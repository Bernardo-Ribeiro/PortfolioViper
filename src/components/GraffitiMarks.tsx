/**
 * Filtros e gradientes SVG globais:
 * - #gold-metallic: rampa dourada metálica extraída diretamente do logo V creator
 * - #spray-paint / #dry-brush: textura real de spray e pincel seco nos traços de grafite
 */
export function GraffitiDefs() {
  return (
    <svg className="graffiti-defs" width="0" height="0" aria-hidden="true">
      <defs>
        {/* Gradiente dourado metálico idêntico ao logo V creator */}
        <linearGradient id="gold-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#966520" />
          <stop offset="22%" stopColor="#d49d45" />
          <stop offset="44%" stopColor="#f8dd98" />
          <stop offset="52%" stopColor="#fcefbf" />
          <stop offset="68%" stopColor="#dba750" />
          <stop offset="86%" stopColor="#c08a37" />
          <stop offset="100%" stopColor="#f5d37a" />
        </linearGradient>

        {/* Textura de spray-paint com névoa suave + borda granulada */}
        <filter id="spray-paint" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
            result="gritty"
          />
          <feGaussianBlur in="gritty" stdDeviation="2.6" result="mist" />
          <feMerge>
            <feMergeNode in="mist" />
            <feMergeNode in="gritty" />
          </feMerge>
        </filter>

        {/* Textura de pincel seco / marcador áspero */}
        <filter id="dry-brush" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.09"
            numOctaves="2"
            seed="3"
            result="brushNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="brushNoise"
            scale="3.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Traço monumental em spray dourado metálico do "V" oficial do logo V creator,
 * animado via GSAP stroke-dashoffset ao longo da entrada e em parallax no scroll.
 */
export function SprayBrandV({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`graffiti-svg spray-v-svg${className ? ` ${className}` : ''}`}
      viewBox="0 0 780 640"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="graffiti-draw-path"
        filter="url(#spray-paint)"
        d="M96 226 L 118 564 C 120 598, 134 600, 148 566 C 218 408, 326 248, 456 122 C 554 28, 660 6, 718 46 C 752 70, 752 126, 728 176"
        stroke="url(#gold-metallic)"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="graffiti-drip-path"
        filter="url(#dry-brush)"
        d="M128 594 L 126 632 M 728 176 L 726 218"
        stroke="url(#gold-metallic)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Seta curvada com loop feita em marcador dourado metálico.
 */
export function CurvedLoopArrow({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`graffiti-svg${className ? ` ${className}` : ''}`}
      viewBox="0 0 130 96"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="graffiti-draw-path"
        filter="url(#dry-brush)"
        d="M10 18 C 44 6, 78 16, 72 42 C 66 64, 42 54, 48 36 C 54 18, 92 24, 108 76"
        stroke="url(#gold-metallic)"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="graffiti-draw-path"
        filter="url(#dry-brush)"
        d="M92 66 L 109 80 L 118 58"
        stroke="url(#gold-metallic)"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Rabisco zigue-zague em marcador dourado sob títulos de seção.
 */
export function MarkerScribble({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`graffiti-svg${className ? ` ${className}` : ''}`}
      viewBox="0 0 260 28"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="graffiti-draw-path"
        filter="url(#dry-brush)"
        d="M4 18 L 246 8 L 28 21 L 254 15"
        stroke="url(#gold-metallic)"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Círculo rabiscado duplo em ouro metálico envolvendo palavras ou selos.
 */
export function MarkerCircle({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`graffiti-svg${className ? ` ${className}` : ''}`}
      viewBox="0 0 240 96"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="graffiti-draw-path"
        filter="url(#dry-brush)"
        d="M34 22 C 94 4, 212 8, 226 42 C 238 72, 166 90, 92 88 C 22 86, 4 62, 16 36 C 28 12, 118 6, 206 20"
        stroke="url(#gold-metallic)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Estrela rabiscada à mão em ouro metálico.
 */
export function MarkerStarburst({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`graffiti-svg${className ? ` ${className}` : ''}`}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="graffiti-draw-path"
        filter="url(#dry-brush)"
        d="M32 6 L 32 58 M 8 32 L 56 32 M 13 14 L 51 50 M 51 13 L 14 51 M 24 8 L 40 56"
        stroke="url(#gold-metallic)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
