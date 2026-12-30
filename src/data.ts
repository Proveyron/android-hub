import releases from '@/releases.json';
import { appConfigs, type AppConfig } from '@/apps.config';
import type { AppVersion, Category, HubApp } from '@/types';

interface RawAsset {
  name: string;
  size: number;
  downloads: number;
  contentType: string;
  url: string;
}

interface RawRelease {
  tag: string;
  name: string;
  published: string;
  prerelease: boolean;
  body: string;
  assets: RawAsset[];
}

interface GitHubRelease {
  tag_name?: string;
  name?: string;
  published_at?: string | null;
  created_at?: string;
  prerelease?: boolean;
  draft?: boolean;
  body?: string | null;
  assets?: Array<{
    name?: string;
    size?: number;
    download_count?: number;
    content_type?: string;
    browser_download_url?: string;
  }>;
}

export type ReleaseRegistry = Record<string, RawRelease[]>;

export interface HubData {
  apps: HubApp[];
  categories: CategoryFilter[];
  hubStats: {
    apps: number;
    inDevelopment: number;
    versions: number;
    downloads: number;
  };
  lastSynced: string;
}

export type CategoryFilter = 'Todos os apps' | Category;

export const OWNER = 'Proveyron';
/** Todos os repositórios públicos de releases usados pelos apps configurados. */
export const RELEASE_REPOS = Array.from(
  new Set(appConfigs.flatMap((config) => config.releasesRepos)),
);

/**
 * Extrai a versão do nome do asset ("LeanMirror-3.2.2-universal.apk" -> "3.2.2",
 * "pt-ffmpeg-bridge-setup-0.1.0.exe" -> "0.1.0", "LimitlessLimiter-1.0.0-win-x64.exe" -> "1.0.0").
 * Se o nome do arquivo não trouxer versão, usa a tag da release ("leanmirror-v12" não traz
 * versão semântica; "v3.2.2" traz -> "3.2.2").
 */
function versionFromAsset(assetName: string, releaseTag = ''): string | undefined {
  const fromAsset = assetName.match(/(\d+\.\d+(?:\.\d+)?)/)?.[1];
  if (fromAsset) return fromAsset;
  return releaseTag.match(/(\d+\.\d+(?:\.\d+)?)/)?.[1];
}

/**
 * Reúne todas as versões que trazem um asset baixável (APK no Android, instalador .exe/.msi/.zip
 * no Windows) para o app. Os repositórios são lidos na ordem declarada na configuração, então o
 * repositório canônico de OTA vence quando a mesma build foi publicada duas vezes.
 */
function collectVersions(config: AppConfig, registry: ReleaseRegistry): AppVersion[] {
  if (config.releasesRepos.length === 0) return [];

  const pattern = new RegExp(config.assetPattern);
  const versions = new Map<string, { published: string; value: AppVersion }>();

  for (const repo of config.releasesRepos) {
    for (const release of registry[repo] ?? []) {
      if (!config.tagPrefixes.some((prefix) => release.tag.startsWith(prefix))) continue;
      if (release.prerelease) continue;

      const asset = release.assets.find((candidate) => pattern.test(candidate.name));
      if (!asset) continue;

      const version = versionFromAsset(asset.name, release.tag);
      if (!version || versions.has(version)) continue;

      versions.set(version, {
        published: release.published,
        value: {
          version,
          tag: release.tag,
          date: (release.published || '').slice(0, 10),
          notes: release.body || 'Sem notas de lançamento.',
          sizeBytes: asset.size,
          assetName: asset.name,
          assetUrl: asset.url,
          repo,
          downloads: asset.downloads,
        },
      });
    }
  }

  return [...versions.values()]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((entry) => entry.value);
}

function toApp(config: AppConfig, registry: ReleaseRegistry): HubApp {
  const versions = collectVersions(config, registry);
  const latest = versions[0];
  const oldest = versions[versions.length - 1];
  const isWeb = config.platform === 'web' || Boolean(config.webUrl);
  const active = isWeb || versions.length > 0;

  return {
    id: config.id,
    name: config.name,
    platform: config.platform,
    packageName: config.packageName,
    tagline: config.tagline,
    description: config.description,
    category: config.category,
    icon: config.icon,
    iconUrl: config.iconUrl,
    color: config.color,
    requirement: config.requirement,
    architectures: config.architectures,
    featured: config.featured,
    status: active ? config.status : 'in-development',
    webUrl: config.webUrl,
    screenshots: config.screenshots,
    features: config.features,
    versions,
    version: latest?.version ?? '',
    sizeBytes: latest?.sizeBytes ?? 0,
    updatedAt: latest?.date ?? '',
    releasedAt: oldest?.date ?? '',
    downloads: versions.reduce((total, version) => total + version.downloads, 0),
    assetUrl: latest?.assetUrl,
    assetName: latest?.assetName,
    developer: OWNER,
  };
}

export function buildHubData(registry: ReleaseRegistry, generatedAt: string): HubData {
  const apps = appConfigs.map((config) => toApp(config, registry));
  return {
    apps,
    categories: ['Todos os apps', ...Array.from(new Set(apps.map((app) => app.category)))],
    hubStats: {
      apps: apps.filter((app) => app.status === 'released').length,
      inDevelopment: apps.filter((app) => app.status !== 'released').length,
      versions: apps.reduce((total, app) => total + app.versions.length, 0),
      downloads: apps.reduce((total, app) => total + app.downloads, 0),
    },
    lastSynced: generatedAt,
  };
}

/** Snapshot embutido no bundle: usado na primeira pintura e como fallback se o GitHub falhar. */
const fallbackRegistry = (releases.repos ?? {}) as ReleaseRegistry;

export const fallbackHubData: HubData = buildHubData(fallbackRegistry, releases.generatedAt);

function mapRelease(release: GitHubRelease): RawRelease {
  const draft = Boolean(release.draft);
  return {
    tag: release.tag_name ?? '',
    name: release.name ?? '',
    published: release.published_at || release.created_at || '',
    prerelease: Boolean(release.prerelease),
    body: (release.body ?? '').trim(),
    assets: draft
      ? []
      : (release.assets ?? []).map((asset) => ({
          name: asset.name ?? '',
          size: asset.size ?? 0,
          downloads: asset.download_count ?? 0,
          contentType: asset.content_type ?? '',
          url: asset.browser_download_url ?? '',
        })),
  };
}

async function fetchRepoReleases(repo: string, signal?: AbortSignal): Promise<RawRelease[]> {
  const out: RawRelease[] = [];
  for (let page = 1; page <= 5; page += 1) {
    const url = `https://api.github.com/repos/${OWNER}/${repo}/releases?per_page=100&page=${page}`;
    const res = await fetch(url, {
      signal,
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status} for ${repo}`);
    const batch = (await res.json()) as GitHubRelease[];
    if (!Array.isArray(batch)) throw new Error(`Resposta inválida do GitHub para ${repo}`);
    const mapped = batch.map(mapRelease);
    out.push(...mapped);
    if (batch.length < 100) break;
  }
  return out;
}

/**
 * Busca as releases ao vivo na API pública do GitHub a cada carregamento da página, usando os
 * assets `browser_download_url` das releases. Um repositório que falhar (limite de taxa, rede)
 * cai para a cópia dele no snapshot embutido; se nenhum responder, o snapshot inteiro é mantido.
 */
export async function fetchLiveHubData(signal?: AbortSignal): Promise<HubData> {
  let okCount = 0;
  const entries = await Promise.all(
    RELEASE_REPOS.map(async (repo) => {
      try {
        const live = await fetchRepoReleases(repo, signal);
        okCount += 1;
        return [repo, live] as const;
      } catch (error) {
        if (signal?.aborted) throw error;
        // Um repositório indisponível não derruba os outros: usa o snapshot dele como fallback.
        return [repo, fallbackRegistry[repo] ?? []] as const;
      }
    }),
  );
  if (okCount === 0) throw new Error('Nenhum repositório do GitHub respondeu');
  const registry: ReleaseRegistry = Object.fromEntries(entries);
  return buildHubData(registry, new Date().toISOString());
}
