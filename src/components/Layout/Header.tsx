import { Music2 } from 'lucide-react';
import { useRagamStore } from '../../store/progressStore';
import { TanpuraToggleButton } from '../Tanpura/TanpuraControls';
import type { Route } from '../../types/raga';

const NAV: { label: string; route: Route; match: Route['name'][] }[] = [
  { label: 'Today', route: { name: 'home' }, match: ['home'] },
  { label: 'Raga Library', route: { name: 'library' }, match: ['library', 'raga'] },
  { label: 'Harmonium', route: { name: 'harmonium' }, match: ['harmonium'] },
  { label: 'Ear Training', route: { name: 'ear-training' }, match: ['ear-training'] },
  { label: 'Progress', route: { name: 'progress' }, match: ['progress'] },
];

export default function Header() {
  const route = useRagamStore((s) => s.route);
  const navigate = useRagamStore((s) => s.navigate);

  return (
    <header className="sticky top-0 z-40 border-b border-parchment bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => navigate({ name: 'home' })}
          className="flex items-center gap-2.5 text-left"
          aria-label="Ragam — go to today"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight text-gold-soft shadow-sm">
            <Music2 className="h-4.5 w-4.5" aria-hidden />
          </span>
          <span>
            <span className="block font-serif text-xl font-semibold leading-none tracking-wide text-ink">
              Ragam
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.22em] text-saffron-deep">
              One raga every day
            </span>
          </span>
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = item.match.includes(route.name);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-paper text-ink shadow-inner' : 'text-ink-soft hover:bg-paper/70 hover:text-ink'
                }`}
              >
                {item.label}
                {active && <span className="mx-auto mt-0.5 block h-0.5 w-5 rounded-full bg-saffron" aria-hidden />}
              </button>
            );
          })}
        </nav>

        <TanpuraToggleButton />
      </div>

      {/* mobile nav */}
      <nav aria-label="Primary mobile" className="flex gap-1 overflow-x-auto px-4 pb-2 lg:hidden">
        {NAV.map((item) => {
          const active = item.match.includes(route.name);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.route)}
              aria-current={active ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                active ? 'bg-midnight text-white' : 'bg-paper/80 text-ink-soft hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
