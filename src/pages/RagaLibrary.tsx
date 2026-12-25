import { useMemo, useState } from 'react';
import { CheckCircle2, Search } from 'lucide-react';
import { RAGAS } from '../data/ragas';
import { useRagamStore } from '../store/progressStore';
import RagaCard from '../components/RagaCard/RagaCard';
import { DIFFICULTY_LABEL, type Raga } from '../types/raga';

type TimeFilter = 'All' | Raga['timeOfDay'];
type DiffFilter = 'All' | 1 | 2 | 3;

export default function RagaLibrary() {
  const [query, setQuery] = useState('');
  const [time, setTime] = useState<TimeFilter>('All');
  const [diff, setDiff] = useState<DiffFilter>('All');
  const [onlyMine, setOnlyMine] = useState<'all' | 'done' | 'todo'>('all');
  const completedLessons = useRagamStore((s) => s.completedLessons);

  const thaats = useMemo(() => [...new Set(RAGAS.map((r) => r.thaat))].sort(), []);
  const [thaat, setThaat] = useState('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RAGAS.filter((r) => {
      if (q && !`${r.name} ${r.hindiName} ${r.thaat} ${r.mood}`.toLowerCase().includes(q)) return false;
      if (time !== 'All' && r.timeOfDay !== time) return false;
      if (diff !== 'All' && r.difficulty !== diff) return false;
      if (thaat !== 'All' && r.thaat !== thaat) return false;
      if (onlyMine === 'done' && !completedLessons[r.id]) return false;
      if (onlyMine === 'todo' && completedLessons[r.id]) return false;
      return true;
    });
  }, [query, time, diff, thaat, onlyMine, completedLessons]);

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
      active ? 'bg-midnight text-white' : 'border border-parchment bg-ivory text-ink-soft hover:border-gold hover:text-ink'
    }`;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-saffron-deep">Raga Library</p>
      <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">Twenty-four ragas, one path</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Ordered for learning: open pentatonic ragas first, then colour notes, both-Ni shimmers,
        and the grave dusk ragas. Every card opens a full lesson — structure, mood, pakad and practice.
      </p>

      <div className="mt-6 rounded-2xl border border-parchment bg-[#fffdf6] p-4 shadow-sm">
        <label className="flex items-center gap-2 rounded-full border border-parchment bg-ivory px-4 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-ink-soft" aria-hidden />
          <span className="sr-only">Search ragas</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, thaat or mood — try “evening” or “Marwa”…"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none"
            aria-label="Search ragas"
          />
        </label>

        <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by time of day">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">Time</span>
          {(['All', 'Morning', 'Afternoon', 'Evening', 'Night', 'Any time'] as TimeFilter[]).map((t) => (
            <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t} className={chip(time === t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by difficulty">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">Level</span>
          {(['All', 1, 2, 3] as DiffFilter[]).map((d) => (
            <button
              key={String(d)}
              type="button"
              onClick={() => setDiff(d)}
              aria-pressed={diff === d}
              className={chip(diff === d)}
            >
              {d === 'All' ? 'All levels' : DIFFICULTY_LABEL[d]}
            </button>
          ))}
          <span className="mx-1 hidden h-4 w-px bg-parchment sm:inline-block" aria-hidden />
          {(['all', 'done', 'todo'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setOnlyMine(v)}
              aria-pressed={onlyMine === v}
              className={chip(onlyMine === v)}
            >
              {v === 'all' ? 'All ragas' : v === 'done' ? 'Completed' : 'Not yet'}
            </button>
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by thaat">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">Thaat</span>
          {['All', ...thaats].map((t) => (
            <button key={t} type="button" onClick={() => setThaat(t)} aria-pressed={thaat === t} className={chip(thaat === t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-ink-soft" aria-live="polite">
        Showing <strong className="text-ink">{results.length}</strong> of 24 ragas
        {Object.keys(completedLessons).length > 0 && (
          <span className="ml-2 inline-flex items-center gap-1 text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
            {Object.keys(completedLessons).length} completed
          </span>
        )}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gold-soft bg-paper/50 px-6 py-12 text-center">
          <p className="font-serif text-xl text-ink">No ragas match those filters</p>
          <p className="mt-1 text-sm text-ink-soft">Loosen a filter or two — the ragas are patient.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTime('All');
              setDiff('All');
              setThaat('All');
              setOnlyMine('all');
            }}
            className="mt-4 rounded-full bg-midnight px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-deep"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((raga) => (
            <RagaCard key={raga.id} raga={raga} />
          ))}
        </div>
      )}
    </main>
  );
}
