import releases from '@/releases.json';
import { appConfigs, type AppConfig } from '@/apps.config';
import type { AndroidApp, AppVersion, Category } from '@/types';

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

const registry = releases.repos as Record<string, RawRelease[]>;

export const lastSynced: string = releases.generatedAt;

/** Extrai "2.2.30" de "Universal-EQ-2.2.30.apk". */
function versionFromAsset(assetName: string): string | undefined {
  return assetName.match(/(\d+\.\d+(?:\.\d+)?)/)?.[1];
}

/**
 * Reúne todas as releases que trazem um APK para o app. Os repositórios são lidos na
 * ordem declarada na configuração, então o repositório canônico de OTA vence quando
 * a mesma build foi publicada duas vezes durante uma migração.
 */
function collectVersions(config: AppConfig): AppVersion[] {
  if (config.releasesRepos.length === 0) return [];

  const pattern = new RegExp(config.apkPattern);
  const versions = new Map<string, { published: string; value: AppVersion }>();

  for (const repo of config.releasesRepos) {
    for (const release of registry[repo] ?? []) {
      if (!config.tagPrefixes.some((prefix) => release.tag.startsWith(prefix))) continue;

      const asset = release.assets.find((candidate) => pattern.test(candidate.name));
      if (!asset) continue;

      const version = versionFromAsset(asset.name);
      if (!version || versions.has(version)) continue;

      versions.set(version, {
        published: release.published,
        value: {
          version,
          tag: release.tag,
          date: (release.published || '').slice(0, 10),
          notes: release.body || 'Sem notas de lançamento.',
          sizeBytes: asset.size,
          apkName: asset.name,
          apkUrl: asset.url,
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

function toApp(config: AppConfig): AndroidApp {
  const versions = collectVersions(config);
  const latest = versions[0];
  const oldest = versions[versions.length - 1];

  return {
    ...config,
    status: versions.length > 0 ? config.status : 'in-development',
    releasesUrl: config.releasesRepos[0]
      ? `https://github.com/${releases.owner}/${config.releasesRepos[0]}/releases`
      : `https://github.com/${releases.owner}`,
    sourceUrl: config.sourceRepo
      ? `https://github.com/${releases.owner}/${config.sourceRepo}`
      : undefined,
    versions,
    version: latest?.version ?? '',
    sizeBytes: latest?.sizeBytes ?? 0,
    updatedAt: latest?.date ?? '',
    releasedAt: oldest?.date ?? '',
    downloads: versions.reduce((total, version) => total + version.downloads, 0),
    apkUrl: latest?.apkUrl,
    apkName: latest?.apkName,
    developer: releases.owner,
  };
}

export const apps: AndroidApp[] = appConfigs.map(toApp);

export type CategoryFilter = 'Todos os apps' | Category;

export const categories: CategoryFilter[] = [
  'Todos os apps',
  ...Array.from(new Set(apps.map((app) => app.category))),
];

export const hubStats = {
  apps: apps.filter((app) => app.status === 'released').length,
  inDevelopment: apps.filter((app) => app.status !== 'released').length,
  versions: apps.reduce((total, app) => total + app.versions.length, 0),
  downloads: apps.reduce((total, app) => total + app.downloads, 0),
};
