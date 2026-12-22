import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PARTNER_WALL_ENTRIES } from '../data/projects';
import { ViperLogoScript } from './ViperLogoScript';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function NeonScriptPartners() {
  const reduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const listDriftX = useTransform(scrollYProgress, [0, 1], ['3.2%', '-3.2%']);
  const isInView = useInView(sectionRef, { once: true, amount: 0.28 });

  return (
    <section
      ref={sectionRef}
      className="section section--deep section--urban-grid neon-partners-section"
      aria-labelledby="partners-heading"
    >
      <div className="container neon-partners-inner">
        <div className="neon-partners-top">
          <motion.h2
            id="partners-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="neon-partners-title"
          >
            <span className="neon-partners-title-sans">QUEM JÁ PASSOU</span>
            <span className="neon-partners-title-serif">
              <em>pela ilha</em>
            </span>
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
            className="neon-partners-copy"
          >
            Pego poucos projetos por mês para cuidar pessoalmente da montagem, da cor e da mixagem
            final.
          </motion.p>
        </div>

        <div className="neon-partners-script-stage" aria-hidden="true">
          <ViperLogoScript
            write={reduceMotion || isInView}
            glow
            className="neon-partners-script-svg"
          />
        </div>

        <motion.ul
          style={{ x: reduceMotion ? 0 : listDriftX }}
          className="neon-partners-wall"
          aria-label="Marcas e produtoras parceiras"
        >
          {PARTNER_WALL_ENTRIES.map((entry, idx) => (
            <motion.li
              key={entry.name}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_OUT }}
              className={`partner-mark partner-mark--${entry.styleVariant}`}
            >
              {entry.name}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
