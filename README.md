# Proveyron — Hub Android

**Site ao vivo: https://proveyron.vercel.app/**

Hub de download dos aplicativos Android publicados em
[github.com/Proveyron](https://github.com/Proveyron). Mostra o APK mais recente, o histórico
completo de versões, tamanhos reais, contagem de downloads e as notas publicadas no GitHub. Todos
os APKs listados usam atualizações OTA pelo próprio app através do repositório público
`Proveyron/universal-eq-releases`.

A interface do site é totalmente em **português (pt-BR)**.

## O que está no hub

| App | Categoria | Mais recente | Repositório de APK / OTA | OTA no app |
| --- | --- | --- | --- | --- |
| LeanMirror | Utilitários | 3.0.1 | `universal-eq-releases` (`leanmirror-v*`) + `LeanMirror` | sim |
| LeanHome | Utilitários | 1.3 | `universal-eq-releases` (`leanhome-v*`) + `LeanHome` | sim |
| Crypto Portfolio | Finanças | 1.1.1 | `universal-eq-releases` (`cryptoportfolio-v*`) + `crypto-portfolio` | sim |
| Universal EQ | Áudio | 2.2.30 | `universal-eq-releases` (`universal-eq-v*`) + `universal-eq-source` | sim |
| RTA 31 | Áudio | 1.1.7 | `universal-eq-releases` (`rta31-v*`) + `rta31` | sim |
| Quieto | Utilitários | 1.0.1 | `universal-eq-releases` (`quieto-v*`) + `quieto` | sim |
| QR Studio | Utilitários | 1.0.2 | `universal-eq-releases` (`qrstudio-v*`) + `qr-studio` | sim |
| NFS Web | Jogos | 3.6 (arm64) | `universal-eq-releases` (`nfsweb-v*`) | sim (verificado no APK) |

Cada linha é gerada a partir do GitHub Releases. Quando uma nova release é publicada (incluindo
releases OTA em `universal-eq-releases`), o workflow agendado sincroniza o hub e o Vercel
reimplanta automaticamente; sincronização manual: `npm run sync`.

## Contrato de OTA (compartilhado por todos os apps)

- Repositório de OTA: `Proveyron/universal-eq-releases` (público, só artefatos — sem código-fonte
  nem tokens).
- Tags: `<app>-v<versionCode>` — `leanmirror-v*`, `leanhome-v*`, `cryptoportfolio-v*`,
  `universal-eq-v*`, `rta31-v*`, `quieto-v*`, `qrstudio-v*`, `nfsweb-v*`.
- Assets: o APK mais `update.json` com `package`, `versionCode`, `versionName`, `apk`, `sha256`,
  `notes`.
- Cada app filtra pelo próprio prefixo de tag e `package`, baixa anonimamente, verifica SHA-256,
  nome do pacote, versionCode e certificado de assinatura, e abre o instalador do Android.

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

## Atualizando os dados de releases

```bash
npm run sync
```

`scripts/sync-releases.mjs` lê os repositórios listados em `RELEASE_REPOS` (atualmente
`universal-eq-releases`, `universal-eq` e `LeanMirror`) e grava `src/releases.json`. Use um token
em `GITHUB_TOKEN` se atingir o limite da API anônima:

```powershell
$env:GITHUB_TOKEN = (gh auth token)
npm run sync
```

## Como os dados são montados

```
GitHub Releases  ->  scripts/sync-releases.mjs  ->  src/releases.json
                                                          |
src/apps.config.ts (nome, textos, categoria, ícones) ->  src/data.ts  ->  UI
```

Para cada app em `src/apps.config.ts`:

- `releasesRepos` é lido em ordem; o primeiro repositório vence quando a mesma versão existe duas
  vezes (o repositório canônico de OTA vem primeiro).
- `tagPrefixes` filtra as releases que pertencem ao app.
- `apkPattern` seleciona o asset APK dentro da release.
- A versão é lida do nome do APK, ex.: `LeanMirror-3.0.1-universal.apk`.
- Os downloads são os contadores por asset do GitHub no momento da sincronização.
- `status` vira `in-development` automaticamente quando nenhum APK é encontrado.

## Adicionando um app

1. Publique pelo menos uma release no GitHub com um asset `.apk` (idealmente uma release OTA em
   `universal-eq-releases`).
2. Adicione uma entrada em `src/apps.config.ts` (`releasesRepos`, `tagPrefixes`, `apkPattern`,
   pacote, textos, categoria, ícone).
3. Se o APK vier de um repositório novo, adicione-o em `RELEASE_REPOS` em
   `scripts/sync-releases.mjs`.
4. Coloque o ícone em `public/icons/` e capturas em `public/shots/`, e referencie na config.
5. Rode `npm run sync` e `npm run dev`.

## Estrutura do projeto

```
src/
  apps.config.ts        metadados e textos em pt-BR por app
  releases.json         gerado a partir da API do GitHub
  data.ts               combina os dois e deriva versão/tamanho/downloads
  types.ts
  components/           Header, Hero, Featured, Latest, Library, AppModal, ...
  lib/format.ts         formatação de bytes/data/contagem em pt-BR
public/
  icons/                ícones reais dos apps (APK ou assets da loja)
  shots/                capturas reais (Quieto, RTA 31)
scripts/
  sync-releases.mjs
.github/workflows/
  sync-releases.yml     atualiza src/releases.json diária/manualmente (Vercel reimplanta no push)
```

## Deploy

O site está no ar na **Vercel**: https://proveyron.vercel.app/ (projeto
`proveyrons-projects/android-hub`, conectado a este repositório do GitHub — todo push para `main`
reimplanta a produção).

`npm run build` gera um bundle estático em `dist/` com o snapshot de releases embutido; nenhuma
variável de ambiente é necessária em runtime. O workflow `.github/workflows/sync-releases.yml`
atualiza `src/releases.json` todo dia (e manualmente via dispatch) e faz commit, o que dispara o
deploy na Vercel.

Deploy manual a partir da raiz do repositório:

```bash
vercel --prod
```
