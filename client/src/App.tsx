import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { EditorialHero } from './components/sections/EditorialHero';
import { LedgerList } from './components/sections/LedgerList';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { fetchArchive } from './lib/api';
import { archiveItems as fallbackItems } from './config/site';
import type { ArchiveItem } from './types/content';

export function App() {
  const [items, setItems] = useState<ArchiveItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchArchive()
      .then((data) => {
        setItems(data);
        setError(null);
      })
      .catch(() => {
        setError('No se pudo conectar al servidor. Mostrando datos locales.');
        setItems(fallbackItems);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgress />
      <Navbar />
      <main>
        <EditorialHero />
        {error && (
          <div className="mx-auto max-w-6xl px-6 text-xs text-muted md:px-12">
            {error}
          </div>
        )}
        {loading ? (
          <div className="mx-auto max-w-6xl px-6 py-16 text-xs uppercase tracking-[0.2em] text-muted md:px-12">
            Cargando registros...
          </div>
        ) : (
          <LedgerList items={items} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;