export type ProjectFormat = 'horizontal' | 'vertical';
export type ProjectCategory = 'comercial' | 'institucional' | 'agencia';

export interface ProjectScene {
  src: string;
  alt: string;
}

export interface ProjectMorphStat {
  value: string;
  label: string;
  restOnly?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  serifSubtitle?: string;
  client: string;
  category?: ProjectCategory;
  format: ProjectFormat;
  scope: string;
  scopeDetail: string;
  synopsis?: string;
  software: string[];
  results: string;
  resultBadge: string;
  originalUrl: string;
  previewVideoUrl?: string;
  fullVideoUrl?: string;
  thumbnailUrl?: string;
  scenes?: ProjectScene[];
  morphStats?: ProjectMorphStat[];
  thumbArtClass: string;
}

export interface JourneyChapter {
  id: string;
  roman: string;
  themeLabel: string;
  titleSans: string;
  titleSerif: string;
  graffitiTag: string;
  description: string;
  accentColor: string;
  accentSoft: string;
  reverse?: boolean;
  projectId: string;
  badges: string[];
}

export interface PartnerEntry {
  name: string;
  styleVariant: 'serif-italic' | 'sans-bold' | 'sans-wide' | 'boxed-editorial' | 'street-tag' | 'serif-caps';
}

export const SITE_CONFIG = {
  brand: 'Vcr3ator',
  alias: 'VIPER',
  instagramHandle: '@Vcr3ator',
  instagramUrl: 'https://instagram.com/vcr3ator',
  youtubeUrl: 'https://youtube.com/@vcr3ator',
  vimeoUrl: 'https://vimeo.com/vcr3ator',
  email: 'contato@vcr3ator.com',
  logoUrl: './assets/logo-vcreator.png',
  instagramLockupUrl: './assets/instagram-vcr3ator.png',
  aboutPhotoUrl: './assets/media/persona-1.webp',
} as const;

export const SOFTWARE_STACK = [
  { code: 'Pr', name: 'Premiere Pro' },
  { code: 'Ae', name: 'After Effects' },
  { code: 'Dv', name: 'DaVinci Resolve' },
  { code: 'Au', name: 'Audition' },
] as const;

export const SHOWREEL: ProjectItem = {
  id: 'showreel',
  title: 'Showreel 2026',
  serifSubtitle: 'Comerciais, clipes e filmes de marca',
  client: 'Vcr3ator',
  format: 'horizontal',
  scope: 'Montagem, cor e som',
  scopeDetail: 'Montagem principal, color grading no DaVinci e desenho de som',
  synopsis: 'Um minuto com os cortes que mais gosto entre moda, rua e publicidade.',
  software: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
  results: 'Recorte dos últimos trabalhos em 60s',
  resultBadge: 'Reel 2026',
  originalUrl: 'https://vimeo.com/vcr3ator',
  previewVideoUrl: './assets/media/reel-showreel.mp4',
  fullVideoUrl: './assets/media/reel-showreel.mp4',
  thumbnailUrl: './assets/media/showreel.webp',
  thumbArtClass: 'showreel-poster',
};

export const HORIZONTAL_PROJECTS: ProjectItem[] = [
  {
    id: 'h1',
    title: 'Coleção Nocturne',
    serifSubtitle: 'Apex Run Co.',
    client: 'Apex Run Co.',
    category: 'comercial',
    format: 'horizontal',
    scope: 'Corte no bumbo e cor noturna',
    scopeDetail: 'Montagem em 94 BPM, tratamento de cor escuro e som de rua gravado à parte',
    synopsis:
      'Corrida noturna filmada na chuva. Segurei os planos abertos mais tempo que o normal e deixei os cortes rápidos só para quando a batida entra.',
    software: ['Premiere Pro', 'DaVinci Resolve', 'Audition'],
    results: '1.4M views orgânicas em duas semanas',
    resultBadge: '1.4M views',
    originalUrl: 'https://youtube.com/@vcr3ator',
    previewVideoUrl: './assets/media/reel-editorial.mp4',
    fullVideoUrl: './assets/media/reel-editorial.mp4',
    thumbnailUrl: './assets/media/nocturne-1.webp',
    scenes: [
      { src: './assets/media/nocturne-1.webp', alt: 'Coleção Nocturne, plano aberto noturno' },
      { src: './assets/media/nocturne-2.webp', alt: 'Coleção Nocturne, aceleração na passada' },
      { src: './assets/media/nocturne-3.webp', alt: 'Coleção Nocturne, fechamento de som' },
    ],
    morphStats: [
      { value: '1.4M', label: 'Views' },
      { value: '94 BPM', label: 'Base' },
      { value: '62', label: 'Cortes' },
      { value: 'DaVinci', label: 'Cor', restOnly: true },
    ],
    thumbArtClass: 'thumb-art--1',
  },
  {
    id: 'h2',
    title: 'Cypher 011',
    serifSubtitle: 'Produtora Norte e Agência K',
    client: 'Produtora Norte / Agência K',
    category: 'agencia',
    format: 'horizontal',
    scope: 'Montagem, speed ramp e lettering',
    scopeDetail: 'Edição de performance, chicotes de câmera na mão e títulos animados frame a frame',
    synopsis:
      'Gravado num galpão em São Paulo com três câmeras soltas. Aproveitei os borrões de movimento para emendar uma rima na outra sem parecer truque de efeito.',
    software: ['Premiere Pro', 'After Effects'],
    results: '68% de retenção média até o fim',
    resultBadge: '68% retenção',
    originalUrl: 'https://vimeo.com/vcr3ator',
    previewVideoUrl: './assets/media/reel-hiphop.mp4',
    fullVideoUrl: './assets/media/reel-hiphop.mp4',
    thumbnailUrl: './assets/media/cypher-1.webp',
    scenes: [
      { src: './assets/media/cypher-1.webp', alt: 'Cypher 011, luz quente no concreto' },
      { src: './assets/media/cypher-2.webp', alt: 'Cypher 011, transição no movimento' },
      { src: './assets/media/cypher-3.webp', alt: 'Cypher 011, textura de filme à noite' },
    ],
    morphStats: [
      { value: '68%', label: 'Retenção' },
      { value: '02:15', label: 'Tempo' },
      { value: '88', label: 'Cortes' },
      { value: 'AE + PR', label: 'Ilha', restOnly: true },
    ],
    thumbArtClass: 'thumb-art--2',
  },
  {
    id: 'h3',
    title: 'Persona',
    serifSubtitle: 'Kroma Labs',
    client: 'Kroma Labs',
    category: 'institucional',
    format: 'horizontal',
    scope: 'Narrativa, composição VFX e cor',
    scopeDetail: 'Montagem guiada pelo personagem, limpeza de cena, ambiência sonora e cor fria',
    synopsis:
      'Filme curto centrado num único personagem. Tirei quase toda a trilha do meio do vídeo para deixar a respiração e o som da sala conduzirem a tensão.',
    software: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    results: '+3.2x conclusões na página da campanha',
    resultBadge: '+3.2x conclusão',
    originalUrl: 'https://youtube.com/@vcr3ator',
    previewVideoUrl: './assets/media/reel-persona.mp4',
    fullVideoUrl: './assets/media/reel-persona.mp4',
    thumbnailUrl: './assets/media/persona-1.webp',
    scenes: [
      { src: './assets/media/persona-1.webp', alt: 'Persona Kroma, silhueta na névoa' },
      { src: './assets/media/persona-2.webp', alt: 'Persona Kroma, contraluz dourado' },
      { src: './assets/media/persona-3.webp', alt: 'Persona Kroma, plano final fechado' },
    ],
    morphStats: [
      { value: '+3.2x', label: 'Conclusão' },
      { value: '4K', label: 'Master' },
      { value: '54', label: 'Planos' },
      { value: 'Mix 5.1', label: 'Som', restOnly: true },
    ],
    thumbArtClass: 'thumb-art--3',
  },
  {
    id: 'h4',
    title: 'Studio Pro',
    serifSubtitle: 'Volt Audio',
    client: 'Volt Audio',
    category: 'comercial',
    format: 'horizontal',
    scope: 'Corte seco, grave e motion de produto',
    scopeDetail: 'Cortes marcados no sub-grave e close de produto com recorte limpo',
    synopsis:
      'Comercial de fone em que o som manda na imagem. Quando o cancelamento de ruído liga no filme, zerei a trilha inteira por dois segundos.',
    software: ['Premiere Pro', 'After Effects', 'Audition'],
    results: '4.1% de CTR em campanha no YouTube',
    resultBadge: '4.1% CTR',
    originalUrl: 'https://youtube.com/@vcr3ator',
    previewVideoUrl: './assets/media/reel-showreel.mp4',
    fullVideoUrl: './assets/media/reel-showreel.mp4',
    thumbnailUrl: './assets/media/volt-1.webp',
    scenes: [
      { src: './assets/media/volt-1.webp', alt: 'Volt Audio, detalhe lateral do fone' },
      { src: './assets/media/nocturne-2.webp', alt: 'Volt Audio, corte na batida' },
      { src: './assets/media/showreel.webp', alt: 'Volt Audio, assinatura final' },
    ],
    morphStats: [
      { value: '4.1%', label: 'CTR' },
      { value: '00:45', label: 'Versão' },
      { value: '49', label: 'Cortes' },
      { value: 'Foley', label: 'Áudio', restOnly: true },
    ],
    thumbArtClass: 'thumb-art--4',
  },
];

export const ARC_GALLERY_WORKS: {
  id: string;
  title: string;
  caption: string;
  image: string;
  project: ProjectItem;
}[] = [
  {
    id: 'arc-1',
    title: 'Nocturne · Apex Run',
    caption: 'Corrida na chuva cortada em 94 BPM.',
    image: './assets/media/nocturne-1.webp',
    project: HORIZONTAL_PROJECTS[0],
  },
  {
    id: 'arc-2',
    title: 'Cypher 011',
    caption: 'Três câmeras na mão e rima colada no movimento.',
    image: './assets/media/cypher-1.webp',
    project: HORIZONTAL_PROJECTS[1],
  },
  {
    id: 'arc-3',
    title: 'Persona · Kroma',
    caption: 'Pouca trilha, cor fria e foco no ator.',
    image: './assets/media/persona-1.webp',
    project: HORIZONTAL_PROJECTS[2],
  },
  {
    id: 'arc-4',
    title: 'Studio Pro · Volt',
    caption: 'Corte guiado pelo grave e pausa seca no ruído.',
    image: './assets/media/volt-1.webp',
    project: HORIZONTAL_PROJECTS[3],
  },
  {
    id: 'arc-5',
    title: 'Maison V',
    caption: 'Filme de coleção com câmera lenta e vinil.',
    image: './assets/media/arc-5.webp',
    project: HORIZONTAL_PROJECTS[0],
  },
  {
    id: 'arc-6',
    title: 'Torra · Grind Coffee',
    caption: 'Som de cafeteria real, sem banco de áudio genérico.',
    image: './assets/media/arc-6.webp',
    project: HORIZONTAL_PROJECTS[2],
  },
  {
    id: 'arc-7',
    title: 'Apex Pace · Cutdown',
    caption: 'Versão de 30 segundos para mídia paga.',
    image: './assets/media/nocturne-2.webp',
    project: HORIZONTAL_PROJECTS[0],
  },
  {
    id: 'arc-8',
    title: 'Sessão Noturna',
    caption: 'Textura 16mm e flashes curtos de obturador.',
    image: './assets/media/cypher-2.webp',
    project: HORIZONTAL_PROJECTS[1],
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'cap-editorial',
    roman: 'I',
    themeLabel: 'Moda & Comercial',
    titleSans: 'IMAGEM LIMPA,',
    titleSerif: 'batida seca.',
    graffitiTag: 'FINESSE',
    description:
      'Comerciais de marca com enquadramento calmo e corte marcado como sample de disco. Sem pressa onde a foto pede respiro.',
    accentColor: '#e7bc60',
    accentSoft: 'rgba(231, 188, 96, 0.16)',
    reverse: false,
    projectId: 'h1',
    badges: ['94 BPM', 'Cor no DaVinci'],
  },
  {
    id: 'cap-hiphop',
    roman: 'II',
    themeLabel: 'Rua & Hip-Hop',
    titleSans: 'CÂMERA SOLTA,',
    titleSerif: 'rua de verdade.',
    graffitiTag: 'CYPHER',
    description:
      'Clipes e lançamentos de streetwear. A troca de plano aproveita o próprio giro do corpo e a sujeira natural da luz.',
    accentColor: '#e85d3f',
    accentSoft: 'rgba(232, 93, 63, 0.16)',
    reverse: true,
    projectId: 'h2',
    badges: ['Speed Ramp', 'Lettering'],
  },
  {
    id: 'cap-persona',
    roman: 'III',
    themeLabel: 'Personagem & Clima',
    titleSans: 'O CORTE SEGUE',
    titleSerif: 'quem está em cena.',
    graffitiTag: 'PERSONA',
    description:
      'Quando o vídeo gira em torno de uma figura ou estética específica, a cor e o som mudam juntos para sustentar aquele clima.',
    accentColor: '#7fb3c8',
    accentSoft: 'rgba(127, 179, 200, 0.16)',
    reverse: false,
    projectId: 'h3',
    badges: ['VFX Sutil', 'Desenho de Som'],
  },
];

export const VERTICAL_PROJECTS: ProjectItem[] = [
  {
    id: 'v1',
    title: 'Drop 04',
    client: 'Street Drop BR',
    format: 'vertical',
    scope: 'Corte rápido e som',
    scopeDetail: 'Montagem vertical para lançamento de coleção com graves marcados',
    software: ['Premiere Pro', 'After Effects'],
    results: '920K views no Reels',
    resultBadge: '920K views',
    originalUrl: 'https://instagram.com/vcr3ator',
    previewVideoUrl: './assets/media/reel-hiphop.mp4',
    fullVideoUrl: './assets/media/reel-hiphop.mp4',
    thumbnailUrl: './assets/media/vert-1.webp',
    thumbArtClass: 'thumb-art--v1',
  },
  {
    id: 'v2',
    title: 'Campanha Q3',
    client: 'Agência Pulse',
    format: 'vertical',
    scope: 'Abertura forte e legenda',
    scopeDetail: 'Entrada direta nos primeiros dois segundos para anúncio vertical',
    software: ['Premiere Pro', 'After Effects'],
    results: '74% de retenção em mídia paga',
    resultBadge: '74% retenção',
    originalUrl: 'https://instagram.com/vcr3ator',
    previewVideoUrl: './assets/media/reel-editorial.mp4',
    fullVideoUrl: './assets/media/reel-editorial.mp4',
    thumbnailUrl: './assets/media/vert-2.webp',
    thumbArtClass: 'thumb-art--v2',
  },
  {
    id: 'v3',
    title: 'Dia de Torra',
    client: 'Grind Coffee',
    format: 'vertical',
    scope: 'Cor quente e som ambiente',
    scopeDetail: 'Áudio original da torrefação mixado limpo e cor quente no DaVinci',
    software: ['DaVinci Resolve', 'Premiere Pro'],
    results: '1.8M de alcance orgânico',
    resultBadge: '1.8M alcance',
    originalUrl: 'https://instagram.com/vcr3ator',
    previewVideoUrl: './assets/media/reel-showreel.mp4',
    fullVideoUrl: './assets/media/reel-showreel.mp4',
    thumbnailUrl: './assets/media/vert-3.webp',
    thumbArtClass: 'thumb-art--v3',
  },
  {
    id: 'v4',
    title: 'Noite Ao Vivo',
    client: 'Studio Foco',
    format: 'vertical',
    scope: 'Recap de show e cor',
    scopeDetail: 'Resumo vertical de palco entregue na manhã seguinte ao evento',
    software: ['Premiere Pro', 'DaVinci Resolve'],
    results: '+48% salvamentos no perfil',
    resultBadge: '+48% salvos',
    originalUrl: 'https://instagram.com/vcr3ator',
    previewVideoUrl: './assets/media/reel-persona.mp4',
    fullVideoUrl: './assets/media/reel-persona.mp4',
    thumbnailUrl: './assets/media/vert-4.webp',
    thumbArtClass: 'thumb-art--v4',
  },
];

export const PARTNER_WALL_ENTRIES: PartnerEntry[] = [
  { name: 'APEX RUN CO.', styleVariant: 'sans-bold' },
  { name: 'Maison Vellum', styleVariant: 'serif-italic' },
  { name: 'K R O M A', styleVariant: 'sans-wide' },
  { name: 'Produtora Norte', styleVariant: 'boxed-editorial' },
  { name: 'CYPHER 011', styleVariant: 'street-tag' },
  { name: 'VOLT AUDIO', styleVariant: 'serif-caps' },
  { name: 'Street Drop & Co.', styleVariant: 'serif-italic' },
];
