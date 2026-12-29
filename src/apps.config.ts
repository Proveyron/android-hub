import type { Architecture, Category, Screenshot } from '@/types';

export interface AppConfig {
  id: string;
  name: string;
  packageName: string;
  tagline: string;
  description: string;
  features: string[];
  category: Category;
  /** Fallback glyph key used when there is no real icon, see AppIcon. */
  icon: string;
  iconUrl?: string;
  color: string;
  minAndroid: string;
  architectures: Architecture[];
  featured: boolean;
  status: 'released' | 'in-development';
  /** Repository that publishes the APKs. Listed in order of preference. */
  releasesRepos: string[];
  /** Release tag prefixes that belong to this app. */
  tagPrefixes: string[];
  /** Matches the correct APK among a release's assets. */
  apkPattern: string;
  sourceRepo?: string;
  screenshots: Screenshot[];
}

/**
 * Everything here is real: descriptions come from each app's README and
 * release notes, and versions/downloads come from GitHub Releases
 * (see src/releases.json, refreshed with `npm run sync`).
 */
export const appConfigs: AppConfig[] = [
  {
    id: 'leanmirror',
    name: 'LeanMirror',
    packageName: 'com.leanhome.mirror',
    tagline: 'Low-latency 1080p60 screen mirroring from phone to Android TV.',
    description:
      "LeanMirror mirrors an Android phone's screen and audio to an Android TV box over local Wi-Fi - no Miracast, no dongle and no internet needed for streaming. One universal APK runs on both ends: the TV box keeps an always-on background receiver that opens automatically when the phone connects, and the phone sends the screen with Movie mode (audio-clock A/V sync) or Game mode (lowest latency). The TV remote, air mouse or keyboard controls the phone, and updates arrive in-app from GitHub Releases.",
    features: [
      '1080p60 H.264 mirroring, VBR 8-50 Mbps',
      'Movie mode (A/V sync) and Game mode (low latency)',
      'Portrait/landscape rotation with fixed-VirtualDisplay crop',
      'TV-only audio with the optional ADB helper; phone media volume is never changed',
      'TV remote, air mouse and keyboard control (tap, drag, QWERTY)',
      'Always-on TV receiver, 5G router mode and Quick Settings tile',
      'In-app OTA updates from GitHub Releases',
    ],
    category: 'Utilities',
    icon: 'mirror',
    iconUrl: '/icons/leanmirror.png',
    color: '#4F9DFF',
    minAndroid: 'Android 9.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases', 'LeanMirror'],
    tagPrefixes: ['leanmirror-v', 'v'],
    apkPattern: '^LeanMirror-.*\\.apk$',
    sourceRepo: 'LeanMirror',
    screenshots: [],
  },
  {
    id: 'leanhome',
    name: 'LeanHome',
    packageName: 'com.leanhome.tv',
    tagline: 'Fast, bloat-free Android TV launcher with OTA updates.',
    description:
      'LeanHome is a fast, zero-bloat Android TV launcher: one compact APK with a Google TV-style home (featured hero, Favorite Apps, Play Next, More Apps), live app search, a Discover panel and a Manage apps screen. App rows come from what is really installed on the box - no accounts, no analytics, no remote feeds and no sponsored tiles. Network access is used only for in-app OTA updates from GitHub Releases.',
    features: [
      'Google TV-style home with hero carousel and app shelves',
      'Live search with on-screen D-pad keyboard and physical keyboard support',
      'Discover panel: apps, system settings, Wi-Fi, IP and free storage',
      'Manage apps: show or hide any installed app from Home',
      'Air-mouse friendly: arrows move focus, clicks land under the cursor',
      'No ads, no trackers, no accounts; network only for updates',
      'In-app OTA updates from GitHub Releases',
    ],
    category: 'Utilities',
    icon: 'tv',
    iconUrl: '/icons/leanhome.png',
    color: '#2563EB',
    minAndroid: 'Android 9.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['leanhome-v'],
    apkPattern: '^LeanHome-.*\\.apk$',
    sourceRepo: 'LeanHome',
    screenshots: [],
  },
  {
    id: 'crypto-portfolio',
    name: 'Crypto Portfolio',
    packageName: 'com.cryptoportfolio.app',
    tagline: 'Local-first crypto portfolio tracker for Android.',
    description:
      'Crypto Portfolio is an Android-first, local-first app to track a crypto portfolio with real CoinGecko quotes, manual buys and sells, weighted average cost, realized and unrealized profit, cash control, goals and local backup. The wallet starts empty and is built from operations you register; it never connects to exchanges, moves assets or stores private keys. Includes an optional AI advisor/monitor with locally encrypted API key.',
    features: [
      'Real quotes and historical charts from CoinGecko in BRL/USD',
      'Manual buy/sell ledger with average cost, fees and profit',
      'Cash control, goals, portfolio allocation and local backup/restore',
      'Decimal-precise financial calculations',
      'Optional AI advisor and background alerts (key encrypted on-device)',
      'In-app OTA updates from GitHub Releases',
    ],
    category: 'Finance',
    icon: 'portfolio',
    iconUrl: '/icons/crypto-portfolio.png',
    color: '#10B981',
    minAndroid: 'Android 7.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['cryptoportfolio-v'],
    apkPattern: '^CryptoPortfolio-.*\\.apk$',
    sourceRepo: 'crypto-portfolio',
    screenshots: [],
  },
  {
    id: 'universal-eq',
    name: 'Universal EQ',
    packageName: 'com.proveyron.yaeq',
    tagline: 'System-wide parametric EQ with a profile for every album.',
    description:
      'Universal EQ applies a parametric equalizer to everything your phone plays. It keeps a separate profile for each album, remembers the USB DAC you are listening through, and compensates gain automatically so boosted bands never clip. Updates are delivered in-app from GitHub Releases.',
    features: [
      'Parametric bands with individual gain and Q',
      'Per-album preset library with smart matching',
      'USB DAC detection with a profile per DAC',
      'Automatic gain compensation (AUTO GAIN)',
      'Loudness reinforcement, themes and undo',
      'In-app OTA updates from GitHub Releases',
    ],
    category: 'Audio',
    icon: 'eq',
    iconUrl: '/icons/universal-eq.png',
    color: '#F59E0B',
    minAndroid: 'Android 8.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases', 'universal-eq'],
    tagPrefixes: ['universal-eq-v', 'v'],
    apkPattern: '^Universal-EQ-.*\\.apk$',
    sourceRepo: 'universal-eq-source',
    screenshots: [],
  },
  {
    id: 'rta31',
    name: 'RTA 31',
    packageName: 'com.proveyron.rta31',
    tagline: '31-band real-time spectrum analyzer for live audio.',
    description:
      'RTA 31 turns your phone into a one-third-octave spectrum analyzer. Thirty-one bands from 20 Hz to 20 kHz refresh every 25 ms, with peak hold, the loudest band highlighted, and level, peak and total dB readouts. Bars and spectrogram views are included, and updates arrive in-app.',
    features: [
      '31 one-third-octave bands from 20 Hz to 20 kHz',
      'Live readings refreshed every 25 ms',
      'Peak hold and loudest-band marker',
      'Level, peak and total dB readouts',
      'Bars and spectrogram display modes',
      'OTA updates from GitHub Releases',
    ],
    category: 'Audio',
    icon: 'spectrum',
    iconUrl: '/icons/rta31.png',
    color: '#34D399',
    minAndroid: 'Android 8.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases', 'universal-eq'],
    tagPrefixes: ['rta31-v'],
    apkPattern: '^RTA31-.*\\.apk$',
    sourceRepo: 'rta31',
    screenshots: [
      { src: '/shots/rta31-1.jpg', alt: '31 bands with the loudest band highlighted' },
      { src: '/shots/rta31-2.jpg', alt: 'One-third-octave bands updating every 25 ms' },
      { src: '/shots/rta31-3.jpg', alt: 'RTA 31 splash screen' },
    ],
  },
  {
    id: 'quieto',
    name: 'Quieto',
    packageName: 'com.proveyron.quieto',
    tagline: "Silence calls you don't want — without the ring.",
    description:
      "Quieto registers as Android's call-screening app and rejects calls before they ring: either all of them, or only numbers that are not in your contacts (hidden numbers included). It can also dismiss carrier voicemail notifications. Calls, contacts and notifications stay on the device.",
    features: [
      'Reject every incoming call',
      'Reject unknown and hidden numbers',
      'Dismiss carrier voicemail popups',
      "Uses Android's CallScreeningService — no root",
      'Calls and contacts never leave the device',
      'In-app updates from GitHub Releases',
    ],
    category: 'Utilities',
    icon: 'quieto',
    iconUrl: '/icons/quieto.png',
    color: '#7C6CFF',
    minAndroid: 'Android 10+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['quieto-v'],
    apkPattern: '^Quieto-.*\\.apk$',
    sourceRepo: 'quieto',
    screenshots: [
      { src: '/shots/quieto-1.jpg', alt: 'Dashboard filtering unknown callers' },
      { src: '/shots/quieto-2.jpg', alt: 'All calls blocked, dark theme' },
      { src: '/shots/quieto-3.jpg', alt: 'Filter setup and permissions' },
      { src: '/shots/quieto-4.jpg', alt: 'Pix contribution screen' },
      { src: '/shots/quieto-5.jpg', alt: 'Feedback form' },
    ],
  },
  {
    id: 'qr-studio',
    name: 'QR Studio',
    packageName: 'com.lucassilva.qrstudio',
    tagline: 'Offline QR generator and scanner, with no ads.',
    description:
      'QR Studio generates QR codes for links, Wi-Fi, Pix, contacts, e-mail, WhatsApp and locations, then renders them at 1440 px with custom palettes, gradients, dot shapes and a centre logo. It also scans images, PDFs and Office documents for one or many codes — entirely on-device.',
    features: [
      '10 ready-made templates, including Pix BR Code',
      'Wi-Fi, vCard, geo, SMS and WhatsApp payloads',
      'Custom palettes, gradients, dot shapes and centre logo',
      '1440 px PNG export with the required 4-module quiet zone',
      'Batch scanning of images, PDFs and DOCX files',
      'Local history of the last 60 codes',
      'In-app OTA updates from GitHub Releases',
    ],
    category: 'Utilities',
    icon: 'qr',
    color: '#22D3EE',
    minAndroid: 'Android 8.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['qrstudio-v'],
    apkPattern: '^QRStudio-.*\\.apk$',
    sourceRepo: 'qr-studio',
    screenshots: [],
  },
  {
    id: 'nfs-web',
    name: 'NFS Web',
    packageName: 'xyz.nfs2se.app',
    tagline: 'Classic Need for Speed in a native Android shell.',
    description:
      'NFS Web wraps the browser-based Need for Speed builds in a native Android app: a launcher with game cards, touch controls, and a gamepad binder that delivers input straight into the game. Downloads keep running in the background, and update notes are built in.',
    features: [
      'Launcher with multiple Need for Speed titles',
      'Touch controls plus physical gamepad binding',
      'Foreground-service downloads with progress',
      'Fixed 2× internal resolution render path',
      'Per-game update notes and OTA checks',
    ],
    category: 'Gaming',
    icon: 'drift',
    iconUrl: '/icons/nfsweb.png',
    color: '#F59E0B',
    minAndroid: 'Android 7.0+',
    architectures: ['ARM64'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['nfsweb-v'],
    apkPattern: '^NFS-Web-.*\\.apk$',
    screenshots: [],
  },
  {
    id: 'nfs-native',
    name: 'NFS Collection',
    packageName: 'xyz.nfsnative.app',
    tagline: 'Five classic Need for Speed games, running natively.',
    description:
      'One Android app that runs the original Windows executables of five Need for Speed titles through native reimplementation runtimes. The APK ships without game data — each game is installed from an external data pack on first launch. There is no public build yet; the runtimes and pack installer are in the repository.',
    features: [
      'NFS1 SE, NFS II SE, NFS III, High Stakes and Porsche Unleashed',
      'Native runtimes, no emulation layer in the APK',
      'Game data installed from external packs',
      'arm64-v8a and x86_64 builds',
    ],
    category: 'Gaming',
    icon: 'drift',
    color: '#F97316',
    minAndroid: 'Android 7.0+',
    architectures: ['ARM64', 'x86_64'],
    featured: false,
    status: 'in-development',
    releasesRepos: [],
    tagPrefixes: [],
    apkPattern: '^$',
    sourceRepo: 'nfs-native',
    screenshots: [],
  },
];
