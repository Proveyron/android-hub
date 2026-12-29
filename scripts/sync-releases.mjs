/**
 * Pulls every GitHub Release for the apps in this hub and writes src/releases.json.
 *
 *   npm run sync                 # uses GITHUB_TOKEN if set
 *   $env:GITHUB_TOKEN="ghp_..."  # optional, raises the API rate limit
 *
 * Add a repository here if a new app starts publishing APKs somewhere else.
 * App metadata (copy, icons, category) lives in src/apps.config.ts.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const RELEASE_REPOS = ['universal-eq-releases', 'universal-eq', 'LeanMirror'];
const OWNER = 'Proveyron';

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'android-hub-sync',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const outFile = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'releases.json');

async function fetchReleases(repo) {
  const releases = [];
  for (let page = 1; page <= 5; page += 1) {
    const url = `https://api.github.com/repos/${OWNER}/${repo}/releases?per_page=100&page=${page}`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status} for ${repo}: ${await res.text()}`);
    }
    const batch = await res.json();
    releases.push(...batch);
    if (batch.length < 100) break;
  }
  return releases.map((r) => ({
    tag: r.tag_name,
    name: r.name,
    published: r.published_at || r.created_at,
    prerelease: r.prerelease,
    body: (r.body || '').trim(),
    assets: r.assets.map((a) => ({
      name: a.name,
      size: a.size,
      downloads: a.download_count,
      contentType: a.content_type,
      url: a.browser_download_url,
    })),
  }));
}

const repos = {};
for (const repo of RELEASE_REPOS) {
  process.stdout.write(`Fetching ${OWNER}/${repo}… `);
  repos[repo] = await fetchReleases(repo);
  console.log(`${repos[repo].length} releases`);
}

const payload = {
  generatedAt: new Date().toISOString(),
  owner: OWNER,
  repos,
};

await writeFile(outFile, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
console.log(`Wrote ${path.relative(process.cwd(), outFile)}`);
