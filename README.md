# Proveyron — Hub de Apps

**Site ao vivo: https://proveyron.vercel.app/**

Hub de download dos aplicativos **Android**, dos apps **Windows** e dos projetos **web** publicados
por Proveyron. Mostra o arquivo mais recente (APK no Android, instalador `.exe`/`.msi`/`.zip` no
Windows), o histórico disponível, tamanhos reais, contagem de downloads e as notas de cada versão.

Os dados de versões e downloads são buscados **ao vivo na API pública do GitHub Releases** a cada
carregamento da página (`https://api.github.com/repos/Proveyron/<repo>/releases?per_page=100&page=N`)
e todos os botões de download apontam para o `browser_download_url` do asset
(`https://github.com/Proveyron/<repo>/releases/download/...`). O repositório do hub não guarda
nenhum binário: `public/` contém apenas ícones, capturas de tela e o favicon.

A interface do site é totalmente em **português (pt-BR)** e não expõe links clicáveis para páginas
de repositório no GitHub — apenas os downloads das releases.

## O que está no hub

| App | Plataforma | Categoria | Mais recente | Download (GitHub Releases) |
| --- | --- | --- | --- | --- |
| LeanMirror | Android | Utilitários | 3.2.2 | `Proveyron/universal-eq-releases` · `leanmirror-v12/LeanMirror-3.2.2-universal.apk` |
| LeanHome | Android | Utilitários | 1.3 | `Proveyron/universal-eq-releases` · `leanhome-v4/LeanHome-1.3.apk` |
| Crypto Portfolio | Android | Finanças | 1.1.1 | `Proveyron/universal-eq-releases` · `cryptoportfolio-v3/CryptoPortfolio-1.1.1.apk` |
| Universal EQ | Android | Áudio | 2.2.30 | `Proveyron/universal-eq-releases` · `universal-eq-v33/Universal-EQ-2.2.30.apk` |
| RTA 31 | Android | Áudio | 1.1.7 | `Proveyron/universal-eq-releases` · `rta31-v9/RTA31-1.1.7.apk` |
| Quieto | Android | Utilitários | 1.0.1 | `Proveyron/universal-eq-releases` · `quieto-v2/Quieto-1.0.1.apk` |
| QR Studio | Android | Utilitários | 1.0.2 | `Proveyron/universal-eq-releases` · `qrstudio-v3/QRStudio-1.0.2.apk` |
| NFS Web | Android | Jogos | 3.6 (arm64) | `Proveyron/universal-eq-releases` · `nfsweb-v26/NFS-Web-3.6-arm64.apk` |
| pt-ffmpeg-bridge | Windows | Windows | 0.1.0 | `Proveyron/pt-ffmpeg-bridge` · `v0.1.0/pt-ffmpeg-bridge-setup-0.1.0.exe` |
| Limitless Limiter | Windows | Windows | 1.0.0 | `Proveyron/limitless-limiter-releases` · `limitless-limiter-v1/LimitlessLimiter-1.0.0-win-x64.exe` |
| LiveRig Host | Windows | Windows | 0.9.34 | `Proveyron/liverig-host` · `v0.9.34/LiveRigHost-0.9.34-win64.zip` |
| LeanMirror (Windows) | Windows | Windows | 3.3.0 | `Proveyron/LeanMirror` · `v3.3.0/LeanMirror-3.3.0-windows-x64.zip` |
| Sorteador | Web | Web | — | site externo: https://sorteador-web.vercel.app/ |

### Apps Windows

- **pt-ffmpeg-bridge** (`Proveyron/pt-ffmpeg-bridge`, público): instalador Inno Setup
  `pt-ffmpeg-bridge-setup-<versão>.exe` para Windows 10/11 x64 + Pro Tools 12.x. Substitui o helper
  QuickTime 7 por FFmpeg na importação de áudio.
- **Limitless Limiter** (`Proveyron/limitless-limiter-releases`, público): executável portátil
  PyInstaller `LimitlessLimiter-<versão>-win-x64.exe` para Windows 10/11 x64. O código-fonte fica no
  repositório privado `Proveyron/limitless-limiter`; o repositório de releases guarda apenas o
  README e os binários.
- **LiveRig Host** (`Proveyron/liverig-host`, público): host de plugins ao vivo para Windows
  (VST3, ASIO, AES67 experimental, rack/mixer, plugins integrados), empacotado como
  `LiveRigHost-<versão>-win64.zip` com executável portátil, manual em PDF e README. Código-fonte
  C++/JUCE no mesmo repositório. Requer Windows 10/11 x64.
- **LeanMirror (Windows)** (`Proveyron/LeanMirror`, público): build Windows x64 do LeanMirror
  (pacote PyInstaller `LeanMirror-<versão>-windows-x64.zip`), com transmissão de tela+áudio do PC
  (FFmpeg + Opus/UDP/FEC) e recepção de transmissões de TV/celular. Código-fonte em `windows/` no
  repositório do LeanMirror. Requer Windows 10/11 x64 e FFmpeg no `PATH`.

## Modelo de dados (`src/`)

- `types.ts` — `Platform = 'android' | 'windows' | 'web'`, `HubApp`, `AppVersion`, `Category`
  (inclui `Windows`) e `Architecture` (inclui `x64`).
- `apps.config.ts` — metadados e textos em pt-BR por app: `platform`, `requirement` (ex.:
  `Android 9.0+`, `Windows 10/11 (x64)`), `releasesRepos`, `tagPrefixes`, `assetPattern`
  (regex do APK ou do instalador), `architectures`, ícone, capturas e recursos.
- `data.ts` — `fetchLiveHubData()` consulta a API do GitHub para cada repositório de
  `releasesRepos`, monta `assetUrl` a partir de `browser_download_url` e deriva versão, tamanho,
  data e downloads. Se um repositório falhar (limite de taxa, rede), usa a cópia dele no snapshot;
  se nenhum responder, mantém o snapshot inteiro. `src/releases.json` é o snapshot de fallback
  embutido no bundle (primeira pintura e modo offline).
- A versão é extraída do nome do asset (`LeanMirror-3.2.2-universal.apk` → `3.2.2`,
  `pt-ffmpeg-bridge-setup-0.1.0.exe` → `0.1.0`, `LimitlessLimiter-1.0.0-win-x64.exe` → `1.0.0`),
  com fallback para a tag da release.

### UI por plataforma

- **Android:** botão “Baixar” no card e “Baixar APK” no modal; ícone de celular; texto de
  instalação de APK (permitir fonte desconhecida); metadados de pacote, downloads do APK etc.
- **Windows:** botão “Baixar para Windows” no card e no modal; ícone de monitor; requisito de
  sistema (ex.: `Windows 10/11 (x64)`), arquitetura `x64`; texto de instalação de instalador
  `.exe`/`.msi`/`.zip` e aviso de SmartScreen; “Downloads do instalador”.
- **Web:** botão “Abrir site”, sem download.
- Categorias, filtros, contadores e ordenação funcionam para todas as plataformas; a seção de
  instalação tem passos para Android e para Windows.

## OTA do LeanMirror

O LeanMirror 3.2.2+ usa o **GitHub Releases** como fonte de OTA (sem Vercel):

- Repositório: `Proveyron/universal-eq-releases`, releases com tag `leanmirror-v<versionCode>`.
- Assets: `LeanMirror-<versionName>-universal.apk` e `update.json` (`package`, `versionCode`,
  `versionName`, `apk`, `sha256`, `notes`).
- O app verifica SHA-256, nome do pacote, `versionCode` e certificado de assinatura antes de
  instalar. A mesma versão também é publicada em `Proveyron/LeanMirror` (tag `v<versionName>`),
  usada pelo hub como fonte do APK.

O hub não hospeda mais APKs, manifesto OTA nem `releases.json` em `public/`: não existem
`public/downloads/`, `public/ota/` nem `public/releases.json`.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (escuro, tema único de propósito)
- Ícones `lucide-react`
- Sem backend, sem analytics, sem banco de dados

## Começando

```bash
npm install
npm run dev        # http://localhost:5173/
npm run build      # build estática em dist/
npm run typecheck
npm run lint
npm run sync       # atualiza src/releases.json a partir da API do GitHub (GITHUB_TOKEN opcional)
```

## Estrutura do projeto

```
src/
  apps.config.ts        metadados e textos em pt-BR por app (Android, Windows e web)
  releases.json         snapshot de fallback das releases (gerado por `npm run sync`)
  data.ts               busca ao vivo no GitHub + fallback e derivação de versão/tamanho/downloads
  types.ts
  components/           Header, Hero, Library, AppCard, AppModal, ...
  lib/format.ts         formatação de bytes/data/contagem em pt-BR
public/
  icons/                ícones dos apps (Android e Windows)
  shots/                capturas de tela dos apps
  favicon.svg
scripts/
  sync-releases.mjs     regenera src/releases.json (snapshot de fallback)
```

## Deploy

Site em produção: **https://proveyron.vercel.app/** (projeto `proveyrons-projects/android-hub`).
`npm run build` gera o bundle estático em `dist/` (sem binários; apenas HTML/JS/CSS, ícones,
capturas e favicon). Deploy de produção a partir de uma cópia limpa do projeto (sem `.git`,
`node_modules` ou `dist`):

```bash
vercel deploy --prod --yes
```
