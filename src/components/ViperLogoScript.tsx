import { useId } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '../data/projects';

/**
 * Traçados caligráficos exatos do logo oficial `V creator` (viewBox 0 0 765 625),
 * inspirados na técnica de máscara manuscrita de `@systra-tools/neon-script-partners`.
 * Cada segmento possui seu polígono isolado (zero vazamento entre o V e o cursivo "creator")
 * e anima `pathLength: 0 -> 1` em sequência orgânica de escrita à mão,
 * acompanhado de um fio de luz neon-ouro que percorre a assinatura.
 */
const VIPER_LOGO_STROKES = [
  {
    id: 'v-left',
    clipPath: 'M 82 224 L 122 224 L 122 401 L 82 401 Z',
    strokePath: 'M 93 228 L 100 304 L 108 400',
    maskWidth: 46,
    duration: 0.34,
    delay: 0.08,
  },
  {
    id: 'v-bottom',
    clipPath: 'M 98 504 L 185 504 L 185 612 L 98 612 Z',
    strokePath: 'M 111 505 L 114 566 C 115 595 120 604 125 604 C 131 604 140 586 150 554 L 173 505',
    maskWidth: 44,
    duration: 0.36,
    delay: 0.4,
  },
  {
    id: 'v-right-wing',
    clipPath:
      'M 218 401 L 218 372 L 330 218 L 520 38 L 650 8 L 756 8 L 756 190 L 705 190 L 705 55 L 550 86 L 360 276 L 265 401 Z',
    strokePath:
      'M 231 397 C 296 306 392 186 488 101 C 562 42 636 18 684 26 C 734 35 752 96 722 181',
    maskWidth: 50,
    duration: 0.82,
    delay: 0.72,
  },
  {
    id: 'script-creator',
    clipPath:
      'M 10 402 L 268 402 L 285 376 L 420 376 L 420 542 L 186 542 L 186 503 L 10 503 Z',
    strokePath:
      'M 16 470 C 74 466 135 452 198 466 C 254 478 296 420 335 455 C 368 482 388 450 416 458',
    maskWidth: 172,
    duration: 0.78,
    delay: 1.36,
  },
] as const;

interface ViperLogoScriptProps {
  /** Aciona a escrita caligráfica */
  write?: boolean;
  /** Classe extra para posicionamento */
  className?: string;
  /** Intensidade do brilho neon dourado */
  glow?: boolean;
  /** Delay base adicional */
  baseDelay?: number;
}

export function ViperLogoScript({
  write = true,
  className = '',
  glow = true,
  baseDelay = 0,
}: ViperLogoScriptProps) {
  const uid = useId().replace(/:/g, '');
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 765 625"
      fill="none"
      aria-hidden="true"
      className={`viper-logo-script${glow ? ' viper-logo-script--glow' : ''}${className ? ` ${className}` : ''}`}
    >
      <defs>
        <linearGradient id={`${uid}-neon-gold`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c08a37" />
          <stop offset="38%" stopColor="#f8dd98" />
          <stop offset="56%" stopColor="#fff8dc" />
          <stop offset="100%" stopColor="#e7bc60" />
        </linearGradient>

        {VIPER_LOGO_STROKES.map((s) => (
          <clipPath key={`clip-${s.id}`} id={`${uid}-clip-${s.id}`}>
            <path d={s.clipPath} />
          </clipPath>
        ))}

        {VIPER_LOGO_STROKES.map((s) => (
          <mask
            key={`mask-${s.id}`}
            id={`${uid}-mask-${s.id}`}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="765"
            height="625"
          >
            <motion.path
              d={s.strokePath}
              fill="none"
              stroke="white"
              strokeWidth={s.maskWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: write ? 1 : 0 }}
              transition={{
                duration: s.duration,
                delay: baseDelay + s.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </mask>
        ))}
      </defs>

      {/* Camada 1: O próprio logo V creator esculpido em ouro revelado traço a traço */}
      {VIPER_LOGO_STROKES.map((s) => (
        <g
          key={`layer-${s.id}`}
          clipPath={`url(#${uid}-clip-${s.id})`}
          mask={`url(#${uid}-mask-${s.id})`}
        >
          <image
            href={SITE_CONFIG.logoUrl}
            x="0"
            y="0"
            width="765"
            height="625"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>
      ))}

      {/* Camada 2: Fio neon caligráfico luminoso acompanhando a ponta da escrita */}
      {!reduceMotion &&
        VIPER_LOGO_STROKES.map((s) => (
          <motion.path
            key={`spark-${s.id}`}
            d={s.strokePath}
            fill="none"
            stroke={`url(#${uid}-neon-gold)`}
            strokeWidth={s.id === 'script-creator' ? 2.4 : 3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              write
                ? {
                    pathLength: 1,
                    opacity: [0, 0.92, 0.18],
                  }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              duration: s.duration * 1.15,
              delay: baseDelay + s.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
    </svg>
  );
}

/**
 * Assinatura monumental `V creator` escrita por cima do site logo na entrada
 * e que flutua em parallax suave conforme o visitante navega pelo mar de ideias.
 */
export function ViperSiteSignatureOverlay({ active }: { active: boolean }) {
  const reduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 0.25, 1], ['0vh', '-12vh', '-24vh']);
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.28, 0.88, 1], [0.92, 0.5, 0.11, 0.09, 0.22]);
  const scale = useTransform(scrollYProgress, [0, 0.26, 1], [1, 0.84, 0.78]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-3, 1.5, -2]);

  return (
    <motion.div
      aria-hidden="true"
      className="viper-site-signature-overlay"
      style={
        reduceMotion
          ? { opacity: 0.16 }
          : {
              y,
              opacity,
              scale,
              rotate,
            }
      }
    >
      <ViperLogoScript write={active} glow baseDelay={0.18} className="viper-site-signature-svg" />
    </motion.div>
  );
}
