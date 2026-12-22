import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FooterCta } from './components/FooterCta';
import { GraffitiDefs } from './components/GraffitiMarks';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroCurtain } from './components/IntroCurtain';
import { NeonScriptPartners } from './components/NeonScriptPartners';
import { ParallaxJourney } from './components/ParallaxJourney';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ViperSiteSignatureOverlay } from './components/ViperLogoScript';
import type { ProjectItem } from './data/projects';
import { useSmoothScroll } from './lib/useSmoothScroll';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useSmoothScroll(!introDone || Boolean(selectedProject));

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <GraffitiDefs />
      {!introDone && <IntroCurtain onComplete={handleIntroComplete} />}

      {/* Assinatura V creator flutuando sutilmente por cima da jornada */}
      <ViperSiteSignatureOverlay active={introDone} />

      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero introDone={introDone} onOpenProject={setSelectedProject} />
        <ParallaxJourney onOpenProject={setSelectedProject} />
        <ProjectsSection onOpenProject={setSelectedProject} />
        <NeonScriptPartners />
        <AboutSection />
        <FooterCta />
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

export default App;
