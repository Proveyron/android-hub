import type { Architecture, Category, Screenshot } from '@/types';

export interface AppConfig {
  id: string;
  name: string;
  packageName: string;
  tagline: string;
  description: string;
  features: string[];
  category: Category;
  /** Chave do glifo de fallback usada quando não há ícone real, veja AppIcon. */
  icon: string;
  iconUrl?: string;
  color: string;
  minAndroid: string;
  architectures: Architecture[];
  featured: boolean;
  status: 'released' | 'in-development';
  /** Repositório que publica os APKs. Listado em ordem de preferência. */
  releasesRepos: string[];
  /** Prefixos de tag de release que pertencem a este app. */
  tagPrefixes: string[];
  /** Seleciona o APK correto entre os assets de uma release. */
  apkPattern: string;
  sourceRepo?: string;
  /** Para apps que são apenas uma página web: abre no navegador. */
  webUrl?: string;
  screenshots: Screenshot[];
}

/**
 * Tudo aqui é real: as descrições vêm do README e das notas de cada app, e as
 * versões/downloads vêm do GitHub Releases (veja src/releases.json, atualizado
 * com `npm run sync`).
 */
export const appConfigs: AppConfig[] = [
  {
    id: 'leanmirror',
    name: 'LeanMirror',
    packageName: 'com.leanhome.mirror',
    tagline: 'Espelhamento de tela em 1080p60 com baixa latência do celular para a TV Android.',
    description:
      'O LeanMirror espelha a tela e o áudio de um celular Android para uma TV Android pela Wi-Fi local — sem Miracast, sem dongle e sem internet para transmitir. Um único APK universal roda nos dois lados: a TV mantém um receptor ativo em segundo plano que abre sozinho quando o celular conecta, e o celular envia a tela no modo Filme (sincronia A/V pelo relógio de áudio) ou no modo Jogo (menor latência). O controle remoto, air mouse ou teclado da TV pode controlar o celular (acessibilidade opcional ativada nas Configurações do Android, sem ADB/root), e as atualizações chegam pelo próprio app via GitHub Releases.',
    features: [
      'Espelhamento H.264 em 1080p60, VBR de 8 a 50 Mbps',
      'Modo Filme (sincronia A/V) e modo Jogo (baixa latência)',
      'Rotação retrato/paisagem com recorte de VirtualDisplay fixo',
      'Áudio só na TV com mudo automático do celular; o volume de mídia nunca é alterado',
      'Controle pela TV, air mouse e teclado (acessibilidade opcional ativada nas Configurações)',
      'Receptor sempre ativo na TV e bloco rápido nas Configurações Rápidas',
      'Atualizações OTA pelo próprio app via GitHub Releases',
    ],
    category: 'Utilitários',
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
    screenshots: [
      { src: '/shots/leanmirror-1.jpg', alt: 'Tela Receber aguardando o celular' },
      { src: '/shots/leanmirror-2.jpg', alt: 'Aba Transmitir da TV com opções de escala e atualização' },
    ],
  },
  {
    id: 'leanhome',
    name: 'LeanHome',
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
    minAndroid: 'Android 9.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['leanhome-v'],
    apkPattern: '^LeanHome-.*\\.apk$',
    sourceRepo: 'LeanHome',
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
    minAndroid: 'Android 7.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['cryptoportfolio-v'],
    apkPattern: '^CryptoPortfolio-.*\\.apk$',
    sourceRepo: 'crypto-portfolio',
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
    minAndroid: 'Android 8.0+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['universal-eq-v'],
    apkPattern: '^Universal-EQ-.*\\.apk$',
    sourceRepo: 'universal-eq-source',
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
    packageName: 'com.proveyron.rta31',
    tagline: 'Analisador de espectro em tempo real de 31 bandas para áudio ao vivo.',
    description:
      'O RTA 31 transforma o celular em um analisador de espectro de um terço de oitava. Trinta e uma bandas de 20 Hz a 20 kHz são atualizadas a cada 25 ms, com retenção de pico, banda mais forte destacada e leituras de nível, pico e dB total. Inclui modos de barras e espectrograma, e as atualizações chegam pelo próprio app.',
    features: [
      '31 bandas de um terço de oitava, de 20 Hz a 20 kHz',
      'Leituras ao vivo atualizadas a cada 25 ms',
      'Retenção de pico e marcador da banda mais forte',
      'Leituras de nível, pico e dB total',
      'Modos de exibição em barras e espectrograma',
      'Atualizações OTA via GitHub Releases',
    ],
    category: 'Áudio',
    icon: 'spectrum',
    iconUrl: '/icons/rta31.png',
    color: '#34D399',
    minAndroid: 'Android 8.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['rta31-v'],
    apkPattern: '^RTA31-.*\\.apk$',
    sourceRepo: 'rta31',
    screenshots: [
      { src: '/shots/rta31-1.jpg', alt: '31 bandas com a mais forte destacada' },
      { src: '/shots/rta31-2.jpg', alt: 'Bandas de um terço de oitava atualizando a cada 25 ms' },
      { src: '/shots/rta31-3.jpg', alt: 'Tela de abertura do RTA 31' },
    ],
  },
  {
    id: 'quieto',
    name: 'Quieto',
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
    minAndroid: 'Android 10+',
    architectures: ['Universal'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['quieto-v'],
    apkPattern: '^Quieto-.*\\.apk$',
    sourceRepo: 'quieto',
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
    color: '#22D3EE',
    minAndroid: 'Android 8.0+',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['qrstudio-v'],
    apkPattern: '^QRStudio-.*\\.apk$',
    sourceRepo: 'qr-studio',
    screenshots: [
      { src: '/shots/qr-studio-1.jpg', alt: 'Tela inicial com modelos prontos' },
      { src: '/shots/qr-studio-2.jpg', alt: 'Editor de link gerando um QR Code' },
    ],
  },
  {
    id: 'nfs-web',
    name: 'NFS Web',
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
    minAndroid: 'Android 7.0+',
    architectures: ['ARM64'],
    featured: true,
    status: 'released',
    releasesRepos: ['universal-eq-releases'],
    tagPrefixes: ['nfsweb-v'],
    apkPattern: '^NFS-Web-.*\\.apk$',
    screenshots: [
      { src: '/shots/nfs-web-1.jpg', alt: 'NFS II SE no navegador' },
      { src: '/shots/nfs-web-2.jpg', alt: 'NFS III: Hot Pursuit' },
      { src: '/shots/nfs-web-3.jpg', alt: 'NFS: High Stakes' },
    ],
  },
  {
    id: 'sorteador',
    name: 'Sorteador',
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
    minAndroid: 'Navegador',
    architectures: ['Universal'],
    featured: false,
    status: 'released',
    releasesRepos: [],
    tagPrefixes: [],
    apkPattern: '^$',
    webUrl: 'https://sorteador-web.vercel.app/',
    screenshots: [
      { src: '/shots/sorteador-1.jpg', alt: 'Sorteador online de números e nomes' },
    ],
  },
];
