import { useEffect, useMemo, useState } from 'react';
import type { AndroidApp } from '@/types';
import { fallbackHubData, fetchLiveHubData, type HubData } from '@/data';
import type { CategoryFilter } from '@/data';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Featured } from '@/components/Featured';
import { Latest } from '@/components/Latest';
import { Library } from '@/components/Library';
import { InstallGuide } from '@/components/InstallGuide';
import { AppModal } from '@/components/AppModal';
import { Footer } from '@/components/Footer';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Todos os apps');
  const [selected, setSelected] = useState<AndroidApp | null>(null);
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

  const apps = hub.apps;

  const featuredApps = useMemo(
    () => apps.filter((app) => app.featured && app.status === 'released'),
    [apps],
  );

  const latestApp = useMemo(
    () =>
      [...apps]
        .filter((app) => app.status === 'released')
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0] ?? apps[0],
    [apps],
  );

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
          latestApp={latestApp}
          onExplore={() => jump('library')}
          onOpen={setSelected}
        />

        <Featured apps={featuredApps} onOpen={setSelected} />
        <Latest apps={apps} onOpen={setSelected} />

        <Library
          apps={apps}
          query={query}
          category={category}
          onCategory={setCategory}
          onOpen={setSelected}
          onReset={() => {
            setQuery('');
            setCategory('Todos os apps');
          }}
        />

        <InstallGuide />
      </main>

      <Footer lastSynced={hub.lastSynced} />

      <AppModal key={selected?.id ?? 'none'} app={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
