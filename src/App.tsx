import { useMemo, useState } from 'react';
import type { AndroidApp } from '@/types';
import { apps, hubStats, type CategoryFilter } from '@/data';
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

  const featuredApps = useMemo(
    () => apps.filter((app) => app.featured && app.status === 'released'),
    [],
  );

  const latestApp = useMemo(
    () =>
      [...apps]
        .filter((app) => app.status === 'released')
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0] ?? apps[0],
    [],
  );

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen">
      <Header query={query} onQuery={setQuery} onJump={jump} />

      <main>
        <Hero
          totalApps={hubStats.apps}
          totalReleases={hubStats.versions}
          totalDownloads={hubStats.downloads}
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

      <Footer />

      <AppModal key={selected?.id ?? 'none'} app={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
