import { useCallback, useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { ProjectBento } from './components/ProjectBento';
import { FieldDecisionsSection } from './components/FieldDecisionsSection';
import { BenchmarkSection } from './components/BenchmarkSection';
import { SkillsAndTimeline } from './components/SkillsAndTimeline';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDrawer } from './components/ProjectDrawer';
import { CommandPalette } from './components/CommandPalette';
import { PrintResume } from './components/PrintResume';
import { SectionScrollDetent } from './components/SectionScrollDetent';
import type { ProjectItem } from './data/profile';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  });

  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('portfolio_theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const handlePrintResume = useCallback(() => {
    window.print();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-reveal observer with immediate visibility for above-the-fold and safe fallback
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!els.length) return;

    const reveal = (el: HTMLElement) => {
      el.dataset.reveal = 'visible';
    };

    if (typeof IntersectionObserver === 'undefined') {
      els.forEach(reveal);
      return;
    }

    const vh = window.innerHeight || 900;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.95) {
        reveal(el);
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    els.forEach((el) => {
      if (el.dataset.reveal !== 'visible') {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-[100dvh]">
      <TopNav
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onPrintResume={handlePrintResume}
      />

      <main>
        <HeroSection onPrintResume={handlePrintResume} />
        <ArchitectureExplorer />
        <ProjectBento onSelectProject={(p) => setActiveProject(p)} />
        <FieldDecisionsSection onSelectProject={(p) => setActiveProject(p)} />
        <BenchmarkSection />
        <SkillsAndTimeline />
      </main>

      <ContactFooter onPrintResume={handlePrintResume} />

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={(p) => setActiveProject(p)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(p) => setActiveProject(p)}
        onToggleTheme={toggleTheme}
        onPrintResume={handlePrintResume}
      />

      <SectionScrollDetent />

      <PrintResume />
    </div>
  );
}

export default App;
