import { useEffect } from 'react';
import Header from './components/Layout/Header';
import Home from './pages/Home';
import RagaLibrary from './pages/RagaLibrary';
import RagaDetail from './pages/RagaDetail';
import HarmoniumStudio from './pages/HarmoniumStudio';
import EarTraining from './pages/EarTraining';
import Progress from './pages/Progress';
import { useRagamStore } from './store/progressStore';
import { Music2 } from 'lucide-react';

/**
 * Ragam — single-page app with store-driven routing.
 * The tanpura engine lives outside React (engine/tanpura.ts), so the
 * drone keeps sounding while pages change.
 */
export default function App() {
  const route = useRagamStore((s) => s.route);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">
        {route.name === 'home' && <Home key="home" />}
        {route.name === 'library' && <RagaLibrary key="library" />}
        {route.name === 'raga' && <RagaDetail key={route.ragaId} ragaId={route.ragaId} />}
        {route.name === 'harmonium' && <HarmoniumStudio key="harmonium" />}
        {route.name === 'ear-training' && <EarTraining key="ear" />}
        {route.name === 'progress' && <Progress key="progress" />}
      </div>
      <footer className="border-t border-parchment bg-paper/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center sm:px-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight text-gold-soft" aria-hidden>
            <Music2 className="h-4 w-4" />
          </span>
          <p className="font-serif text-lg text-ink">Ragam</p>
          <p className="max-w-md text-sm leading-relaxed text-ink-soft">
            One Raga. Every Day. A Lifetime of Listening.
          </p>
          <p className="max-w-lg text-xs leading-relaxed text-ink-soft">
            Raga structures follow the widely taught Bhatkhande-based convention; where schools
            differ, the lesson page says so. Tunings use just-intonation ratios relative to your Sa —
            an approximation of a living, context-shaped intonation.
          </p>
        </div>
      </footer>
    </div>
  );
}
