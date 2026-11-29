# Proveyron — Android Hub

A download hub for every Android app published under
[github.com/Proveyron](https://github.com/Proveyron). It lists the latest APK, the
full version history, real file sizes, real download counts and the release notes
that were published on GitHub.

> This started as a Bolt template full of invented apps, versions, screenshots and
> download counts. All of that is gone: `src/data.ts` is derived from GitHub
> Releases and `src/apps.config.ts` only contains copy pulled from each app's
> README/release notes.

## What is in the hub

| App | Category | Latest | APK repository |
| --- | --- | --- | --- |
| Universal EQ | Audio | 2.2.26 | `universal-eq-releases` |
| RTA 31 | Audio | 1.1.4 | `universal-eq-releases` |
| Quieto | Utilities | 1.0.1 | `universal-eq-releases` |
| QR Studio | Utilities | 1.0.2 | `universal-eq-releases` |
| NFS Web | Gaming | 3.6 (arm64) | `universal-eq-releases` |
| NFS Collection | Gaming | source only | `nfs-native` |

Every row is generated. When a new release is published, run the sync script and
the hub picks it up.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (dark, single theme on purpose)
- `lucide-react` icons
- No backend, no analytics, no database

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static build in dist/
npm run typecheck
npm run lint
```

## Refreshing the release data

```bash
npm run sync
```

`scripts/sync-releases.mjs` reads the repositories listed in `RELEASE_REPOS`
(currently `universal-eq-releases` and `universal-eq`) and writes
`src/releases.json`. Point `GITHUB_TOKEN` at a token if you hit the anonymous
API rate limit:

```powershell
$env:GITHUB_TOKEN = "ghp_..."
npm run sync
```

## How the data is assembled

```
GitHub Releases  ->  scripts/sync-releases.mjs  ->  src/releases.json
                                                          |
src/apps.config.ts (name, copy, category, icons)  ->  src/data.ts  ->  UI
```

For each app in `src/apps.config.ts`:

- `releasesRepos` is searched in order. The first repository wins when the same
  version exists twice (for example during the OTA repository migration).
- `tagPrefixes` filters releases that belong to the app.
- `apkPattern` selects the APK asset inside a release.
- The version is read from the APK filename, e.g. `Universal-EQ-2.2.26.apk`.
- Download counts are GitHub's per-asset counters at sync time.
- `status` becomes `in-development` automatically when no APK was found.

Version notes are intentionally left in the language they were published in
(mostly Portuguese).

## Adding an app

1. Publish at least one GitHub Release with an `.apk` asset.
2. Add an entry to `src/apps.config.ts` (`releasesRepos`, `tagPrefixes`,
   `apkPattern`, package name, copy, category, icon).
3. If the APK comes from a new repository, add it to `RELEASE_REPOS` in
   `scripts/sync-releases.mjs`.
4. Drop a launcher icon in `public/icons/` and screenshots in `public/shots/`,
   then reference them from the config.
5. Run `npm run sync` and `npm run dev`.

## Project layout

```
src/
  apps.config.ts        curated, factual metadata per app
  releases.json         generated from the GitHub API
  data.ts               merges both, derives latest version/size/downloads
  types.ts
  components/           Header, Hero, Featured, Latest, Library, AppModal, ...
  lib/format.ts         byte/date/count formatting
public/
  icons/                real launcher icons (APK or store assets)
  shots/                real store screenshots (Quieto, RTA 31)
scripts/
  sync-releases.mjs
```

## Deploying

`npm run build` produces a fully static `dist/`. Any static host works
(Netlify, Vercel, Cloudflare Pages, GitHub Pages). No environment variables are
needed at runtime — the release snapshot is baked into the bundle.
