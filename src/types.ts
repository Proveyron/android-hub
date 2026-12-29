export type Category = 'Audio' | 'Utilities' | 'Finance' | 'Gaming' | 'Experimental';

export type Architecture = 'ARM64' | 'ARMv7' | 'Universal' | 'x86_64';

export interface AppVersion {
  /** Version name extracted from the APK file, e.g. "2.2.26". */
  version: string;
  /** GitHub release tag, e.g. "universal-eq-v29". */
  tag: string;
  /** Release date (YYYY-MM-DD). */
  date: string;
  /** Raw release notes from GitHub. */
  notes: string;
  sizeBytes: number;
  apkName: string;
  apkUrl: string;
  repo: string;
  /** GitHub download counter for this APK asset at sync time. */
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
  /** Key for the generated fallback icon. */
  icon: string;
  /** Real launcher icon extracted from the APK or store assets. */
  iconUrl?: string;
  color: string;
  minAndroid: string;
  architectures: Architecture[];
  featured: boolean;
  status: 'released' | 'in-development';
  releasesUrl: string;
  sourceUrl?: string;
  screenshots: Screenshot[];
  features: string[];

  /** All versions, newest first. Empty for apps that have no public build yet. */
  versions: AppVersion[];

  /** Derived from the newest version. */
  version: string;
  sizeBytes: number;
  updatedAt: string;
  releasedAt: string;
  downloads: number;
  apkUrl?: string;
  apkName?: string;
}
