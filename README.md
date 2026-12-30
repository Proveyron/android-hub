# Proveyron — Hub Android

**Site ao vivo: https://proveyron.vercel.app/**

Hub de download dos aplicativos Android e projetos web publicados por Proveyron. Mostra o APK
mais recente, o histórico disponível, tamanhos reais, contagem de downloads e as notas de cada
versão. **Enquanto a conta do GitHub estiver indisponível, todos os recursos, dados de versões e
APKs são servidos pela própria Vercel** — nenhum download ou carregamento depende do GitHub.

A interface do site é totalmente em **português (pt-BR)**.

## O que está no hub

| App | Categoria | Mais recente | Download |
| --- | --- | --- | --- |
| LeanMirror | Utilitários | 3.1.0 | `/downloads/LeanMirror-3.1.0-universal.apk` |
| LeanHome | Utilitários | 1.3 | `/downloads/LeanHome-1.3.apk` |
| Crypto Portfolio | Finanças | 1.1.1 | `/downloads/CryptoPortfolio-1.1.1.apk` |
| Universal EQ | Áudio | 2.2.30 | `/downloads/Universal-EQ-2.2.30.apk` |
| RTA 31 | Áudio | 1.1.7 | `/downloads/RTA31-1.1.7.apk` |
| Quieto | Utilitários | 1.0.1 | `/downloads/Quieto-1.0.1.apk` |
| QR Studio | Utilitários | 1.0.2 | `/downloads/QRStudio-1.0.2.apk` |
| NFS Web | Jogos | 3.6 (arm64) | `/downloads/NFS-Web-3.6-arm64.apk` |
| Sorteador | Web | — | https://sorteador-web.vercel.app/ |

Cada APK fica em `public/downloads/` e é servido pela Vercel com
`Content-Type: application/vnd.android.package-archive`.

## Dados de releases (espelho Vercel)

- `public/releases.json` (cópia idêntica a `src/releases.json`) é servido em
  **https://proveyron.vercel.app/releases.json** e carregado a cada abertura da página
  (`fetchLiveHubData`). Os URLs de assets são caminhos locais (`/downloads/...`).
- O snapshot embutido no bundle (`src/releases.json`) é usado como fallback se a busca falhar.
- Nenhum pedido é feito ao GitHub (nem API, nem links de download).
- Para publicar uma versão nova enquanto o GitHub estiver fora do ar: copie o APK para
  `public/downloads/`, adicione a entrada em `src/releases.json` (e copie para
  `public/releases.json`) e rode o deploy na Vercel.

## OTA do LeanMirror

O LeanMirror 3.2.0+ usa o hub como fonte principal de OTA:

- Manifesto: **https://proveyron.vercel.app/ota/leanmirror/update.json**
- APK: **https://proveyron.vercel.app/downloads/<apk>**
- Campos do manifesto: `package`, `versionCode`, `versionName`, `apk`, `sha256`, `notes`.
- O app verifica SHA-256, nome do pacote, `versionCode` e certificado de assinatura antes de
  instalar. Se a Vercel não responder, o `OtaUpdater` ainda tenta o fallback pelo GitHub
  Releases.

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
```

## Estrutura do projeto

```
src/
  apps.config.ts        metadados e textos em pt-BR por app
  releases.json         registry local (espelhado em public/releases.json)
  data.ts               combina config + registry e deriva versão/tamanho/downloads
  types.ts
  components/           Header, Hero, Library, AppModal, ...
  lib/format.ts         formatação de bytes/data/contagem em pt-BR
public/
  icons/                ícones reais dos apps
  shots/                capturas reais
  downloads/            APKs servidos pela Vercel
  ota/leanmirror/       update.json do OTA do LeanMirror
  releases.json         registry servido em /releases.json
```

## Deploy

Site em produção: **https://proveyron.vercel.app/** (projeto
`proveyrons-projects/android-hub`). `npm run build` gera o bundle estático em `dist/` e copia
`public/` (ícones, capturas, APKs, manifesto OTA e `releases.json`). Deploy manual:

```bash
vercel --prod
```
