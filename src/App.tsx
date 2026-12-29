import { useEffect, useRef, useState } from 'react';
import type { AndroidApp } from '@/types';
import { fallbackHubData, fetchLiveHubData, type HubData } from '@/data';
import type { CategoryFilter } from '@/data';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Library } from '@/components/Library';
import { InstallGuide } from '@/components/InstallGuide';
import { AppModal } from '@/components/AppModal';
import { Footer } from '@/components/Footer';

const MODAL_EXIT_MS = 180;

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Todos os apps');
  const [selected, setSelected] = useState<AndroidApp | null>(null);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const [hub, setHub] = useState<HubData>(fallbackHubData);

  // Atualiza as versões ao vivo do GitHub a cada carregamento, sem depender de um novo
  // commit/deploy no repositório do hub. Se a API falhar, fica o snapshot embutido.
  useEffect(() => {
    const controller = new AbortController();
    fetchLiveHubData(controller.signal)
      .then((live) => setHub(live))
      .catch(() => {
        /* mantém o snapshot embutido */
      });
    return () => controller.abort();
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openApp = (app: AndroidApp) => {
    window.clearTimeout(closeTimer.current);
    setClosing(false);
    setSelected(app);
  };

  const closeApp = () => {
    if (!selected || closing) return;
    setClosing(true);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setSelected(null);
      setClosing(false);
    }, MODAL_EXIT_MS);
  };

  const apps = hub.apps;

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen">
      <Header query={query} onQuery={setQuery} onJump={jump} />

      <main>
        <Hero
          totalApps={hub.hubStats.apps}
          totalReleases={hub.hubStats.versions}
          totalDownloads={hub.hubStats.downloads}
        />

        <Library
          apps={apps}
          query={query}
          category={category}
          onCategory={setCategory}
          onOpen={openApp}
          onReset={() => {
            setQuery('');
            setCategory('Todos os apps');
          }}
        />

        <InstallGuide />
      </main>

      <Footer lastSynced={hub.lastSynced} />

      <AppModal
        key={selected?.id ?? 'none'}
        app={selected}
        closing={closing}
        onClose={closeApp}
      />
    </div>
  );
}
