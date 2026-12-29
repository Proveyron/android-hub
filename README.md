# Proveyron - Android Hub

**Live hub: https://proveyron.vercel.app/**

A download hub for the Android apps published under
[github.com/Proveyron](https://github.com/Proveyron). It lists the latest APK, the full version
history, real file sizes, real download counts and the release notes published on GitHub. Every
listed APK uses in-app OTA updates through the public releases-only repository
`Proveyron/universal-eq-releases`.

## What is in the hub

| App | Category | Latest | APK / OTA repository | In-app OTA |
| --- | --- | --- | --- | --- |
| LeanMirror | Utilities | 3.0.1 | `universal-eq-releases` (`leanmirror-v*`) + `LeanMirror` | yes |
| LeanHome | Utilities | 1.3 | `universal-eq-releases` (`leanhome-v*`) + `LeanHome` | yes |
| Crypto Portfolio | Finance | 1.1.1 | `universal-eq-releases` (`cryptoportfolio-v*`) + `crypto-portfolio` | yes |
| Universal EQ | Audio | 2.2.30 | `universal-eq-releases` (`universal-eq-v*`) + `universal-eq-source` | yes |
| RTA 31 | Audio | 1.1.7 | `universal-eq-releases` (`rta31-v*`) + `rta31` | yes |
| Quieto | Utilities | 1.0.1 | `universal-eq-releases` (`quieto-v*`) + `quieto` | yes |
| QR Studio | Utilities | 1.0.2 | `universal-eq-releases` (`qrstudio-v*`) + `qr-studio` | yes |
| NFS Web | Gaming | 3.6 (arm64) | `universal-eq-releases` (`nfsweb-v*`) | yes |
| NFS Collection | Gaming | source only | `nfs-native` | — |

Every row is generated from GitHub Releases. When a new release is published (including OTA
releases in `universal-eq-releases`), the scheduled workflow syncs the hub and redeploys it
automatically; a manual sync is `npm run sync`.

## OTA contract (shared by all apps)

- OTA repository: public `Proveyron/universal-eq-releases` (artifacts only, no source or tokens).
- Tags: `<app>-v<versionCode>` — `leanmirror-v*`, `leanhome-v*`, `cryptoportfolio-v*`,
  `universal-eq-v*`, `rta31-v*`, `quieto-v*`, `qrstudio-v*`, `nfsweb-v*`.
- Assets: the APK plus `update.json` with `package`, `versionCode`, `versionName`, `apk`,
  `sha256`, `notes`.
- Each app filters by its own tag prefix and `package`, downloads anonymously, verifies SHA-256,
  package name, versionCode and signing certificate, then opens Android's installer.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (dark, single theme on purpose)
- `lucide-react` icons
- No backend, no analytics, no database

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173/
npm run build      # static build in dist/
npm run typecheck
npm run lint
```

## Refreshing the release data

```bash
npm run sync
```

`scripts/sync-releases.mjs` reads the repositories listed in `RELEASE_REPOS` (currently
`universal-eq-releases`, `universal-eq` and `LeanMirror`) and writes `src/releases.json`. Point
`GITHUB_TOKEN` at a token if you hit the anonymous API rate limit:

```powershell
$env:GITHUB_TOKEN = (gh auth token)
npm run sync
```

## How the data is assembled

```
GitHub Releases  ->  scripts/sync-releases.mjs  ->  src/releases.json
                                                          |
src/apps.config.ts (name, copy, category, icons)  ->  src/data.ts  ->  UI
```

For each app in `src/apps.config.ts`:

- `releasesRepos` is searched in order. The first repository wins when the same version exists
  twice (the canonical OTA repository is listed first).
- `tagPrefixes` filters releases that belong to the app.
- `apkPattern` selects the APK asset inside a release.
- The version is read from the APK filename, e.g. `LeanMirror-3.0.1-universal.apk`.
- Download counts are GitHub's per-asset counters at sync time.
- `status` becomes `in-development` automatically when no APK was found.

Version notes are intentionally left in the language they were published in (mostly Portuguese).

## Adding an app

1. Publish at least one GitHub Release with an `.apk` asset (ideally an OTA release in
   `universal-eq-releases`).
2. Add an entry to `src/apps.config.ts` (`releasesRepos`, `tagPrefixes`, `apkPattern`, package
   name, copy, category, icon).
3. If the APK comes from a new repository, add it to `RELEASE_REPOS` in
   `scripts/sync-releases.mjs`.
4. Drop a launcher icon in `public/icons/` and screenshots in `public/shots/`, then reference
   them from the config.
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
.github/workflows/
  sync-releases.yml     refresh src/releases.json daily/manually (Vercel redeploys on push)
```

## Deploying

The site is live on **Vercel**: https://proveyron.vercel.app/ (project
`proveyrons-projects/android-hub`, connected to this GitHub repository, so every push to `main`
redeploys production).

`npm run build` produces a static `dist/` bundle with the release snapshot baked in; no environment
variables are needed at runtime. `.github/workflows/sync-releases.yml` refreshes
`src/releases.json` every day (and on manual dispatch) and commits it, which triggers the Vercel
deployment.

Manual deploy from the repository root:

```bash
vercel --prod
```
