import type { Architecture, Category, Platform, Screenshot } from '@/types';

export interface AppConfig {
  id: string;
  name: string;
  platform: Platform;
  packageName: string;
  tagline: string;
  description: string;
  features: string[];
  category: Category;
  /** Chave do glifo de fallback usada quando não há ícone real, veja AppIcon. */
  icon: string;
  iconUrl?: string;
  color: string;
  requirement: string;
  architectures: Architecture[];
  featured: boolean;
  status: 'released' | 'in-development';
  /** Repositórios públicos do GitHub que publicam as releases deste app, em ordem de preferência. */
  releasesRepos: string[];
  /** Prefixos de tag de release que pertencem a este app. */
  tagPrefixes: string[];
  /** Seleciona o APK/instalador correto entre os assets de uma release. */
  assetPattern: string;
  /** Para apps que são apenas uma página web: abre no navegador. */
  webUrl?: string;
  screenshots: Screenshot[];
}

/**
 * Tudo aqui é real: as descrições vêm do README e das notas de cada app, e as versões e
 * downloads vêm ao vivo do GitHub Releases (API pública do GitHub) a cada carregamento da
 * página; src/releases.json é apenas o snapshot de fallback, atualizado com `npm run sync`.
 */
export const appConfigs: AppConfig[] = [
  {
    id: 'leanmirror',
    name: 'LeanMirror',
    platform: 'android',
    packageName: 'com.leanhome.mirror',
    tagline: 'Espelhamento de tela em 1080p60 com baixa latência do celular para a TV Android.',
    description:
      'O LeanMirror espelha a tela e o áudio de um celular Android para uma TV Android pela Wi-Fi local — sem Miracast, sem dongle e sem internet para transmitir. Um único APK universal roda nos dois lados: a TV mantém um receptor ativo em segundo plano que abre sozinho quando o celular conecta, e o celular envia a tela no modo Filme (padrão, 30 Mbps: estabilidade e sincronia A/V 1:1 pelo relógio de áudio, buffer de 200 ms com prefill de 150 ms, sem underruns) ou no modo Jogo (24 Mbps: latência mínima, vídeo renderizado imediatamente sem esperar o relógio de áudio, buffer de 100 ms com prefill de 60 ms). O controle remoto, air mouse ou teclado da TV pode controlar o celular (acessibilidade opcional ativada nas Configurações do Android, sem ADB/root), e as atualizações chegam pelo próprio app via GitHub Releases.',
    features: [
      'Espelhamento H.264 em 1080p60, VBR de 8 a 50 Mbps',
      'Modo Filme (padrão, 30 Mbps, piso 24): estabilidade e sincronia A/V 1:1, sem underruns',
      'Modo Jogo (24 Mbps, piso 18): latência mínima, vídeo renderizado sem esperar o relógio de áudio',
      'Rotação retrato/paisagem com recorte de VirtualDisplay fixo',
      'Áudio só na TV com mudo automático do celular; o volume de mídia nunca é alterado',
      'Receptor sempre ativo na TV e bloco rápido nas Configurações Rápidas',
      'Diálogos de atualização no visual do app e OTA via GitHub Releases',
    ],
    category: 'Utilitários',
    icon: 'mirror',
    iconUrl: '/icons/leanmirror.png',
    color: '#4F9DFF',
    requirement: 'Android 9.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases', 'LeanMirror'],
    tagPrefixes: ['leanmirror-v', 'v'],
    assetPattern: '^LeanMirror-.*\\.apk$',
    screenshots: [
      { src: '/shots/leanmirror-1.jpg', alt: 'Tela Receber aguardando o celular' },
      { src: '/shots/leanmirror-2.jpg', alt: 'Aba Transmitir da TV com opções de escala e atualização' },
    ],
  },
  {
    id: 'leanhome',
    name: 'LeanHome',
    platform: 'android',
    packageName: 'com.leanhome.tv',
    tagline: 'Launcher Android TV rápido, sem bloat e com atualizações OTA.',
    description:
      'O LeanHome é um launcher Android TV rápido e sem excessos: um APK compacto com tela inicial estilo Google TV (destaque em carrossel, Apps Favoritos, Continuar assistindo, Mais apps), busca ao vivo de apps, painel Descobrir e tela Gerenciar apps. As fileiras vêm do que está realmente instalado na TV — sem contas, sem analytics, sem feeds remotos e sem anúncios. A rede é usada apenas para atualizações OTA pelo GitHub Releases.',
    features: [
      'Tela inicial estilo Google TV com carrossel de destaque e prateleiras de apps',
      'Busca ao vivo com teclado na tela via D-pad e suporte a teclado físico',
      'Painel Descobrir: apps, configurações do sistema, Wi-Fi, IP e armazenamento livre',
      'Gerenciar apps: mostre ou oculte qualquer app instalado na tela inicial',
      'Compatível com air mouse: setas movem o foco, cliques vão para o que está sob o cursor',
      'Sem anúncios, rastreadores ou contas; rede só para atualizações',
      'Atualizações OTA pelo próprio app via GitHub Releases',
    ],
    category: 'Utilitários',
    icon: 'tv',
    iconUrl: '/icons/leanhome.png',
    color: '#2563EB',
    requirement: 'Android 9.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['leanhome-v'],
    assetPattern: '^LeanHome-.*\\.apk$',
    screenshots: [
      { src: '/shots/leanhome-1.jpg', alt: 'Tela inicial com destaque e apps favoritos' },
      { src: '/shots/leanhome-2.jpg', alt: 'Painel Descobrir com atalhos do sistema' },
      { src: '/shots/leanhome-3.jpg', alt: 'Grade completa de apps instalados' },
      { src: '/shots/leanhome-4.jpg', alt: 'Menu Configurações' },
    ],
  },
  {
    id: 'crypto-portfolio',
    name: 'Crypto Portfolio',
    platform: 'android',
    packageName: 'com.cryptoportfolio.app',
    tagline: 'Controle de portfólio de criptomoedas local-first para Android.',
    description:
      'O Crypto Portfolio é um app Android local-first para acompanhar um portfólio de criptomoedas com cotações reais da CoinGecko, compras e vendas manuais, custo médio ponderado, lucro realizado e não realizado, controle de caixa, metas e backup local. A carteira começa vazia e é montada pelas operações que você registra; nunca conecta a corretoras, não movimenta ativos e não guarda chaves privadas. Inclui um consultor/monitor de IA opcional com chave de API criptografada no aparelho.',
    features: [
      'Cotações reais e gráficos históricos da CoinGecko em BRL/USD',
      'Livro manual de compras e vendas com custo médio, taxas e lucro',
      'Controle de caixa, metas, alocação da carteira e backup/restauração local',
      'Cálculos financeiros com precisão decimal',
      'Consultor de IA e alertas em segundo plano opcionais (chave criptografada no aparelho)',
      'Atualizações OTA pelo próprio app via GitHub Releases',
    ],
    category: 'Finanças',
    icon: 'portfolio',
    iconUrl: '/icons/crypto-portfolio.png',
    color: '#10B981',
    requirement: 'Android 7.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['cryptoportfolio-v'],
    assetPattern: '^CryptoPortfolio-.*\\.apk$',
    screenshots: [
      { src: '/shots/crypto-portfolio-1.jpg', alt: 'Tela inicial do portfólio' },
      { src: '/shots/crypto-portfolio-2.jpg', alt: 'Mercado com cotações reais' },
      { src: '/shots/crypto-portfolio-3.jpg', alt: 'Metas e marcos' },
      { src: '/shots/crypto-portfolio-4.jpg', alt: 'Histórico de operações' },
      { src: '/shots/crypto-portfolio-5.jpg', alt: 'Detalhe do ativo com gráfico' },
    ],
  },
  {
    id: 'universal-eq',
    name: 'Universal EQ',
    platform: 'android',
    packageName: 'com.proveyron.yaeq',
    tagline: 'Equalizador paramétrico para todo o sistema com um perfil para cada álbum.',
    description:
      'O Universal EQ aplica um equalizador paramétrico a tudo o que o celular reproduz. Ele guarda um perfil separado para cada álbum, lembra o DAC USB que você está usando e compensa o ganho automaticamente para que bandas reforçadas nunca saturem. As atualizações chegam pelo próprio app via GitHub Releases.',
    features: [
      'Bandas paramétricas com ganho e Q individuais',
      'Biblioteca de presets por álbum com correspondência inteligente',
      'Detecção de DAC USB com um perfil por DAC',
      'Compensação automática de ganho (AUTO GAIN)',
      'Reforço de loudness, temas e desfazer',
      'Atualizações OTA pelo próprio app via GitHub Releases',
    ],
    category: 'Áudio',
    icon: 'eq',
    iconUrl: '/icons/universal-eq.png',
    color: '#F59E0B',
    requirement: 'Android 8.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['universal-eq-v'],
    assetPattern: '^Universal-EQ-.*\\.apk$',
    screenshots: [
      { src: '/shots/universal-eq-1.jpg', alt: 'Equalizador gráfico de 31 bandas no celular' },
      { src: '/shots/universal-eq-2.jpg', alt: 'Equalizador paramétrico no celular' },
      { src: '/shots/universal-eq-3.jpg', alt: 'Equalizador em tela larga' },
      { src: '/shots/universal-eq-4.jpg', alt: 'EQ do sistema ativo em tela larga' },
    ],
  },
  {
    id: 'rta31',
    name: 'RTA 31',
    platform: 'android',
    packageName: 'com.proveyron.rta31',
    tagline: 'Analisador de espectro em tempo real de 31 bandas para áudio ao vivo.',
    description:
      'O RTA 31 transforma o celular em um analisador de espectro de um terço de oitava. Trinta e uma bandas de 20 Hz a 20 kHz são atualizadas a cada 25 ms, com retenção de pico, banda mais forte destacada e leituras de nível, pico e dB total. Inclui modos de barras e espectrograma, e as atualizações chegam pelo próprio app via GitHub Releases.',
    features: [
      '31 bandas de um terço de oitava, de 20 Hz a 20 kHz',
      'Leituras ao vivo atualizadas a cada 25 ms',
      'Retenção de pico e marcador da banda mais forte',
      'Leituras de nível, pico e dB total',
      'Modos de exibição em barras e espectrograma',
      'Atualizações OTA pelo próprio app via GitHub Releases',
    ],
    category: 'Áudio',
    icon: 'spectrum',
    iconUrl: '/icons/rta31.png',
    color: '#34D399',
    requirement: 'Android 8.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['rta31-v'],
    assetPattern: '^RTA31-.*\\.apk$',
    screenshots: [
      { src: '/shots/rta31-1.jpg', alt: '31 bandas com a mais forte destacada' },
      { src: '/shots/rta31-2.jpg', alt: 'Bandas de um terço de oitava atualizando a cada 25 ms' },
      { src: '/shots/rta31-3.jpg', alt: 'Tela de abertura do RTA 31' },
    ],
  },
  {
    id: 'quieto',
    name: 'Quieto',
    platform: 'android',
    packageName: 'com.proveyron.quieto',
    tagline: 'Silencie chamadas indesejadas — sem tocar.',
    description:
      'O Quieto se registra como o app de triagem de chamadas do Android e rejeita chamadas antes de tocarem: todas elas, ou apenas números que não estão nos seus contatos (incluindo números ocultos). Também pode dispensar notificações de correio de voz da operadora. Chamadas, contatos e notificações ficam no aparelho.',
    features: [
      'Rejeitar todas as chamadas recebidas',
      'Rejeitar números desconhecidos e ocultos',
      'Dispensar pop-ups de correio de voz da operadora',
      'Usa o CallScreeningService do Android — sem root',
      'Chamadas e contatos nunca saem do aparelho',
      'Atualizações OTA pelo próprio app via GitHub Releases',
    ],
    category: 'Utilitários',
    icon: 'quieto',
    iconUrl: '/icons/quieto.png',
    color: '#7C6CFF',
    requirement: 'Android 10+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['quieto-v'],
    assetPattern: '^Quieto-.*\\.apk$',
    screenshots: [
      { src: '/shots/quieto-1.jpg', alt: 'Painel filtrando chamadas desconhecidas' },
      { src: '/shots/quieto-2.jpg', alt: 'Todas as chamadas bloqueadas, tema escuro' },
      { src: '/shots/quieto-3.jpg', alt: 'Configuração do filtro e permissões' },
      { src: '/shots/quieto-4.jpg', alt: 'Tela de contribuição via Pix' },
      { src: '/shots/quieto-5.jpg', alt: 'Formulário de comentários' },
    ],
  },
  {
    id: 'qr-studio',
    name: 'QR Studio',
    platform: 'android',
    packageName: 'com.lucassilva.qrstudio',
    tagline: 'Gerador e leitor de QR Code offline, sem anúncios.',
    description:
      'O QR Studio gera códigos QR para links, Wi-Fi, Pix, contatos, e-mail, WhatsApp e localizações, e os renderiza em 1440 px com paletas personalizadas, gradientes, formatos de pontos e logo central. Também escaneia imagens, PDFs e documentos do Office em busca de um ou vários códigos — tudo no aparelho.',
    features: [
      '10 modelos prontos, incluindo Pix BR Code',
      'Conteúdos Wi-Fi, vCard, localização, SMS e WhatsApp',
      'Paletas personalizadas, gradientes, formatos de pontos e logo central',
      'Exportação PNG em 1440 px com a zona de silêncio de 4 módulos exigida',
      'Leitura em lote de imagens, PDFs e arquivos DOCX',
      'Histórico local dos últimos 60 códigos',
      'Atualizações OTA pelo próprio app via GitHub Releases',
    ],
    category: 'Utilitários',
    icon: 'qr',
    iconUrl: '/icons/qr-studio.png',
    color: '#22D3EE',
    requirement: 'Android 8.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['qrstudio-v'],
    assetPattern: '^QRStudio-.*\\.apk$',
    screenshots: [
      { src: '/shots/qr-studio-1.jpg', alt: 'Tela inicial com modelos prontos' },
      { src: '/shots/qr-studio-2.jpg', alt: 'Editor de link gerando um QR Code' },
    ],
  },
  {
    id: 'nfs-web',
    name: 'NFS Web',
    platform: 'android',
    packageName: 'xyz.nfs2se.app',
    tagline: 'Need for Speed clássico em um shell Android nativo.',
    description:
      'O NFS Web embrulha as builds de Need for Speed para navegador em um app Android nativo: um launcher com cartões de jogos, controles de toque e um mapeador de gamepad que entrega o input direto no jogo. Os downloads continuam em segundo plano e as notas de atualização ficam integradas.',
    features: [
      'Launcher com vários títulos de Need for Speed',
      'Controles de toque e mapeamento de gamepad físico',
      'Downloads em serviço em primeiro plano com progresso',
      'Renderização interna fixa em 2× a resolução',
      'Atualizações OTA pelo próprio app via GitHub Releases (notas por jogo)',
    ],
    category: 'Jogos',
    icon: 'drift',
    iconUrl: '/icons/nfsweb.png',
    color: '#F59E0B',
    requirement: 'Android 7.0+',
    architectures: ['ARM64'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['nfsweb-v'],
    assetPattern: '^NFS-Web-.*\\.apk$',
    screenshots: [
      { src: '/shots/nfs-web-1.jpg', alt: 'NFS II SE no navegador' },
      { src: '/shots/nfs-web-2.jpg', alt: 'NFS III: Hot Pursuit' },
      { src: '/shots/nfs-web-3.jpg', alt: 'NFS: High Stakes' },
    ],
  },
  {
    id: 'pt-ffmpeg-bridge',
    name: 'pt-ffmpeg-bridge',
    platform: 'windows',
    packageName: '',
    tagline: 'Importe FLAC, OGG, Opus, WavPack, ALAC, AAC e mais no Pro Tools — sem QuickTime 7.',
    description:
      'O pt-ffmpeg-bridge é um substituto de código aberto, apoiado pelo FFmpeg, para o auxiliar QuickTime que o Pro Tools usa para importar áudios que não lê nativamente. Ele remove a dependência do QuickTime 7 no Windows e faz a caixa Importar áudio aceitar FLAC (16/24 bits, até 96 kHz e 5.1), OGG Vorbis, Opus, WavPack, FLAC/Opus em MP4, WMA, AC-3/E-AC-3, DTS, TTA, Matroska/WebM, Wave64, ALAC e AAC/M4A com mais precisão. O instalador faz backup do helper original da Avid e o restaura ao desinstalar.',
    features: [
      'FLAC, OGG Vorbis, Opus, WavPack, ALAC, AAC/M4A e áudio de MP4/MOV',
      'WMA, AC-3/E-AC-3, DTS, TTA, Matroska/WebM e Wave64 decodificados pelo FFmpeg',
      'Importação em 24 bits e comprimento exato para AAC/M4A e ALAC',
      'Instalador para Windows 10/11 x64 com backup e restauração do helper da Avid',
      'Instalação silenciosa com /VERYSILENT e suporte a pasta personalizada do Pro Tools',
      'Código aberto, com verificações automáticas de decodificação e protocolo',
    ],
    category: 'Windows',
    icon: 'bridge',
    iconUrl: '/icons/pt-ffmpeg-bridge.png',
    color: '#22D3EE',
    requirement: 'Windows 10/11 (x64) + Pro Tools 12.x',
    architectures: ['x64'],
    featured: true,
    status: 'released',
    releasesRepos: ['pt-ffmpeg-bridge'],
    tagPrefixes: ['v'],
    assetPattern: '^pt-ffmpeg-bridge-setup-.*\\.exe$',
    screenshots: [
      {
        src: '/shots/pt-ffmpeg-bridge-1.jpg',
        alt: 'pt-ffmpeg-bridge: importação de FLAC, OGG, Opus, WavPack, ALAC e AAC no Pro Tools sem QuickTime 7',
      },
    ],
  },
  {
    id: 'limitless-limiter',
    name: 'Limitless Limiter',
    platform: 'windows',
    packageName: '',
    tagline: 'Normalizador de picos e limitador desktop para Windows, com player A/B e análise em tempo real.',
    description:
      'O Limitless Limiter leva qualquer faixa de áudio a um teto fixo (padrão -0,1 dBFS) sem limitar, clipar ou distorcer a forma de onda: ele mede blocos sucessivos de amostras e aplica o ganho exato que cada bloco precisa, com rampas suaves em dB, aumento máximo e lookahead para preservar fades e dinâmica. O app PySide6 traz formas de onda vetoriais A/B, automação de ganho editável, medidores de ganho e LUFS ao vivo, escopo, RTA de 150 bandas, playlist com várias faixas, reprodução A/B sem intervalos e exportação em WAV, FLAC, AIFF, OGG e MP3.',
    features: [
      'Teto fixo por construção (padrão -0,1 dBFS), com modo True Peak 4x',
      'DSP offline com latência zero: blocos, rampa, max rise e lookahead configuráveis',
      'Player A/B sem intervalos, com scrub, loop e troca com crossfade de 8 ms',
      'Automação de ganho editável sobre a forma de onda vetorial',
      'Medidores de ganho e LUFS ao vivo (ITU-R BS.1770), escopo de 30 ms e RTA de 150 bandas',
      'Playlist com múltiplas faixas e exportação em WAV, FLAC, AIFF, OGG e MP3',
    ],
    category: 'Windows',
    icon: 'limiter',
    iconUrl: '/icons/limitless-limiter.png',
    color: '#F59E0B',
    requirement: 'Windows 10/11 (x64)',
    architectures: ['x64'],
    featured: true,
    status: 'released',
    releasesRepos: ['limitless-limiter-releases'],
    tagPrefixes: ['limitless-limiter-v'],
    assetPattern: '^LimitlessLimiter-.*\\.exe$',
    screenshots: [
      { src: '/shots/limitless-limiter-1.jpg', alt: 'Interface completa do Limitless Limiter com formas de onda A/B, medidores e RTA' },
      { src: '/shots/limitless-limiter-2.jpg', alt: 'Deck de forma de onda e playlist com várias faixas' },
      { src: '/shots/limitless-limiter-3.jpg', alt: 'Zoom e automação de ganho sobre a forma de onda' },
      { src: '/shots/limitless-limiter-4.jpg', alt: 'Parâmetros de DSP e limitador' },
      { src: '/shots/limitless-limiter-5.jpg', alt: 'Visualizadores de escopo e RTA' },
    ],
  },
  {
    id: 'sorteador',
    name: 'Sorteador',
    platform: 'web',
    packageName: '',
    tagline: 'Sorteador online de números, nomes, dados e cara ou coroa.',
    description:
      'O Sorteador é uma página web gratuita e sem anúncios para sortear números aleatórios em qualquer intervalo (1 a 10, 1 a 100, 2 a 200, 1 a 1000 ou o que você definir), nomes de uma lista de participantes, dados de RPG e cara ou coroa. Roda direto no navegador, sem instalar nada e sem cadastro.',
    features: [
      'Sorteio de números em qualquer intervalo, sem repetir',
      'Sorteio de nomes de uma lista de participantes',
      'Dados de RPG e cara ou coroa',
      'Histórico de resultados',
      'Grátis, sem anúncios e sem instalação',
      'Abre direto no navegador',
    ],
    category: 'Web',
    icon: 'sorteador',
    iconUrl: '/icons/sorteador.png',
    color: '#A855F7',
    requirement: 'Navegador',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: [],
    tagPrefixes: [],
    assetPattern: '^$',
    webUrl: 'https://sorteador-web.vercel.app/',
    screenshots: [
      { src: '/shots/sorteador-1.jpg', alt: 'Sorteador online de números e nomes' },
    ],
  },
];
