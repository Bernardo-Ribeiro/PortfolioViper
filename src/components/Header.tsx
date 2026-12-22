import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/projects';
import { InstagramIcon, MenuIcon } from './Icons';
import { Magnetic } from './Magnetic';
import { RollText } from './RollText';
import { ScrollProgress } from './ScrollProgress';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="topo">
      <ScrollProgress />

      <div className="container header-inner">
        <a
          className="brand-logo"
          href="#topo"
          aria-label={`${SITE_CONFIG.brand}, página inicial`}
        >
          <img
            className="brand-logo-img"
            src={SITE_CONFIG.logoUrl}
            alt={SITE_CONFIG.brand}
            width={54}
            height={44}
          />
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
          aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <MenuIcon />
        </button>

        <nav
          className={`site-nav${isMenuOpen ? ' is-open' : ''}`}
          id="site-nav"
          aria-label="Navegação principal"
        >
          <ul className="nav-links">
            <li>
              <a
                className="nav-link"
                href="#viagem"
                onClick={() => setIsMenuOpen(false)}
              >
                <RollText>Estilos</RollText>
              </a>
            </li>
            <li>
              <a
                className="nav-link"
                href="#projetos"
                onClick={() => setIsMenuOpen(false)}
              >
                <RollText>Projetos</RollText>
              </a>
            </li>
            <li>
              <a
                className="nav-link"
                href="#sobre"
                onClick={() => setIsMenuOpen(false)}
              >
                <RollText>Sobre</RollText>
              </a>
            </li>
            <li>
              <a
                className="nav-link"
                href="#contato"
                onClick={() => setIsMenuOpen(false)}
              >
                <RollText>Contato</RollText>
              </a>
            </li>
          </ul>

          <Magnetic strength={0.2}>
            <a
              className="btn btn-primary"
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
              <RollText>Chamar no Instagram</RollText>
            </a>
          </Magnetic>
        </nav>
      </div>
    </header>
  );
}
