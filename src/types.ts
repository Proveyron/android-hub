export type Platform = 'android' | 'windows' | 'web';

export type Category =
  | 'Áudio'
  | 'Utilitários'
  | 'Finanças'
  | 'Jogos'
  | 'Windows'
  | 'Web'
  | 'Experimentais';

export type Architecture = 'ARM64' | 'ARMv7' | 'Universal' | 'x86_64' | 'x64';

export interface AppVersion {
  /** Nome da versão extraído do asset (ou da tag), ex.: "3.2.2", "1.0.0". */
  version: string;
  /** Tag da release no GitHub, ex.: "universal-eq-v33", "leanmirror-v12", "limitless-limiter-v1". */
  tag: string;
  /** Data da release (YYYY-MM-DD). */
  date: string;
  /** Notas da release como publicadas no GitHub. */
  notes: string;
  sizeBytes: number;
  /** Nome do arquivo baixável: APK no Android, instalador no Windows. */
  assetName: string;
  /** URL pública do asset no GitHub Releases (browser_download_url). */
  assetUrl: string;
  /** Repositório do GitHub que publica a release. */
  repo: string;
  /** Contador de downloads do asset no GitHub no momento da sincronização. */
  downloads: number;
}

export interface Screenshot {
  src: string;
  alt: string;
}

export interface HubApp {
  id: string;
  name: string;
  developer: string;
  platform: Platform;
  /** Nome do pacote Android; vazio em apps Windows e web. */
  packageName: string;
  tagline: string;
  description: string;
  category: Category;
  /** Chave do ícone gerado de fallback. */
  icon: string;
  /** Ícone real do app (launcher Android ou arte do app desktop). */
  iconUrl?: string;
  color: string;
  /** Requisito de sistema exibido no card e no modal (ex.: "Android 9.0+", "Windows 10/11 (x64)"). */
  requirement: string;
  architectures: Architecture[];
  featured: boolean;
  status: 'released' | 'in-development';
  /** Site externo de apps web (abre no navegador, sem instalar nada). */
  webUrl?: string;
  screenshots: Screenshot[];
  features: string[];

  /** Todas as versões, mais recentes primeiro. Vazio para apps sem build pública. */
  versions: AppVersion[];

  /** Derivado da versão mais recente. */
  version: string;
  sizeBytes: number;
  updatedAt: string;
  releasedAt: string;
  downloads: number;
  assetUrl?: string;
  assetName?: string;
}
