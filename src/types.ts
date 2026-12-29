export type Category = 'Áudio' | 'Utilitários' | 'Finanças' | 'Jogos' | 'Web' | 'Experimentais';

export type Architecture = 'ARM64' | 'ARMv7' | 'Universal' | 'x86_64';

export interface AppVersion {
  /** Nome da versão extraído do arquivo APK, ex.: "2.2.30". */
  version: string;
  /** Tag da release no GitHub, ex.: "universal-eq-v33". */
  tag: string;
  /** Data da release (YYYY-MM-DD). */
  date: string;
  /** Notas da release como publicadas no GitHub. */
  notes: string;
  sizeBytes: number;
  apkName: string;
  apkUrl: string;
  repo: string;
  /** Contador de downloads do asset no GitHub no momento da sincronização. */
  downloads: number;
}

export interface Screenshot {
  src: string;
  alt: string;
}

export interface AndroidApp {
  id: string;
  name: string;
  developer: string;
  packageName: string;
  tagline: string;
  description: string;
  category: Category;
  /** Chave do ícone gerado de fallback. */
  icon: string;
  /** Ícone real do launcher (extraído do APK ou de materiais da loja). */
  iconUrl?: string;
  color: string;
  minAndroid: string;
  architectures: Architecture[];
  featured: boolean;
  status: 'released' | 'in-development';
  releasesUrl: string;
  sourceUrl?: string;
  /** Site externo de apps web (abre no navegador, sem APK). */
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
  apkUrl?: string;
  apkName?: string;
}
