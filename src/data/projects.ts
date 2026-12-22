export type ProjectFormat = 'horizontal' | 'vertical';
export type ProjectCategory = 'comercial' | 'institucional' | 'agencia';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category?: ProjectCategory;
  format: ProjectFormat;
  scope: string;
  scopeDetail: string;
  software: string[];
  results: string;
  resultBadge: string;
  originalUrl: string;
  /** Caminho para preview curto .mp4/.webm (3–5s) carregado no hover */
  previewVideoUrl?: string;
  /** Caminho para vídeo completo (.mp4/.webm) ou URL de embed (YouTube/Vimeo) */
  fullVideoUrl?: string;
  /** Caminho da thumbnail padronizada (ex.: './thumbs/projeto-1.jpg') */
  thumbnailUrl?: string;
  /** Classe visual de fallback enquanto a thumbnail real não é adicionada */
  thumbArtClass: string;
}

export const SITE_CONFIG = {
  brand: 'Vcr3ator',
  instagramHandle: '@Vcr3ator',
  instagramUrl: 'https://instagram.com/vcr3ator',
  youtubeUrl: 'https://youtube.com/@vcr3ator',
  vimeoUrl: 'https://vimeo.com/vcr3ator',
  email: 'contato@vcr3ator.com',
  logoUrl: './assets/logo-vcreator.png',
  instagramLockupUrl: './assets/instagram-vcr3ator.png',
  aboutPhotoUrl: '', // Ex.: './assets/foto-sobre.jpg'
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
  client: 'Seleção de Marcas, Agências & Produtoras',
  format: 'horizontal',
  scope: 'Corte, cor, sound design e direção de ritmo',
  scopeDetail: 'Corte principal, direção de ritmo, color grading, sound design e motion',
  software: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
  results: 'Principais entregas comerciais e institucionais em 60 segundos',
  resultBadge: 'Showreel 2026',
  originalUrl: 'https://vimeo.com',
  previewVideoUrl: '',
  fullVideoUrl: '',
  thumbArtClass: 'showreel-poster',
};

export const HORIZONTAL_PROJECTS: ProjectItem[] = [
  {
    id: 'h1',
    title: 'Lançamento Coleção Nocturne',
    client: 'Apex Run Co.',
    category: 'comercial',
    format: 'horizontal',
    scope: 'Corte, color grading e sound design',
    scopeDetail: 'Corte principal, color grading cinematográfico e sound design',
    software: ['Premiere Pro', 'DaVinci Resolve', 'Audition'],
    results: '1.4M views orgânicas em 14 dias',
    resultBadge: '1.4M views orgânicas',
    originalUrl: 'https://youtube.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--1',
  },
  {
    id: 'h2',
    title: 'Manifesto — Movimento Urbano',
    client: 'Produtora Norte / Agência K',
    category: 'agencia',
    format: 'horizontal',
    scope: 'Montagem narrativa, ritmo e motion',
    scopeDetail: 'Montagem narrativa, ritmo musical e motion de títulos',
    software: ['Premiere Pro', 'After Effects'],
    results: '68% de retenção média até o final',
    resultBadge: '68% retenção média',
    originalUrl: 'https://vimeo.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--2',
  },
  {
    id: 'h3',
    title: 'Filme Institucional de Marca',
    client: 'Kroma Labs',
    category: 'institucional',
    format: 'horizontal',
    scope: 'Corte, cor, tratamento de áudio e tipografia',
    scopeDetail: 'Corte, cor, tratamento de áudio e tipografia cinética',
    software: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    results: '+3.2x taxa de conclusão na página de campanha',
    resultBadge: '+3.2x taxa de conclusão',
    originalUrl: 'https://youtube.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--3',
  },
  {
    id: 'h4',
    title: 'Campanha Headphone Studio Pro',
    client: 'Volt Audio',
    category: 'comercial',
    format: 'horizontal',
    scope: 'Edição dinâmica, sound design e motion',
    scopeDetail: 'Edição dinâmica, sound design imersivo e motion de produto',
    software: ['Premiere Pro', 'After Effects', 'Audition'],
    results: '4.1% CTR em anúncios de YouTube',
    resultBadge: '4.1% CTR em mídia paga',
    originalUrl: 'https://youtube.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--4',
  },
];

export const VERTICAL_PROJECTS: ProjectItem[] = [
  {
    id: 'v1',
    title: 'Teaser Drop 04',
    client: 'Street Drop BR',
    format: 'vertical',
    scope: 'Corte, motion e sound design',
    scopeDetail: 'Corte de alto impacto, motion e sound design',
    software: ['Premiere Pro', 'After Effects'],
    results: '920K views no Instagram Reels',
    resultBadge: '920K views',
    originalUrl: 'https://instagram.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--v1',
  },
  {
    id: 'v2',
    title: 'Criativo Performance Q3',
    client: 'Agência Pulse',
    format: 'vertical',
    scope: 'Gancho visual, corte e legendagem',
    scopeDetail: 'Gancho visual nos 3s iniciais, corte ágil e legendagem',
    software: ['Premiere Pro', 'After Effects'],
    results: '74% retenção média em tráfego pago',
    resultBadge: '74% retenção',
    originalUrl: 'https://instagram.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--v2',
  },
  {
    id: 'v3',
    title: 'Bastidores da Torra',
    client: 'Grind Coffee',
    format: 'vertical',
    scope: 'Corte, cor e sound design',
    scopeDetail: 'Corte cadenciado, color grading e sound design foley',
    software: ['DaVinci Resolve', 'Premiere Pro'],
    results: '1.8M de alcance orgânico',
    resultBadge: '1.8M alcance',
    originalUrl: 'https://instagram.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--v3',
  },
  {
    id: 'v4',
    title: 'Recap Evento Ao Vivo',
    client: 'Studio Foco',
    format: 'vertical',
    scope: 'Aftermovie vertical e color',
    scopeDetail: 'Aftermovie vertical, transições fluidas e tratamento de cor',
    software: ['Premiere Pro', 'DaVinci Resolve'],
    results: '+48% salvamentos acima da média do perfil',
    resultBadge: '+48% salvamentos',
    originalUrl: 'https://instagram.com',
    previewVideoUrl: '',
    fullVideoUrl: '',
    thumbnailUrl: '',
    thumbArtClass: 'thumb-art--v4',
  },
];
