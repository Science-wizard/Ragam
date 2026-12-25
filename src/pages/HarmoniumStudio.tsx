import { useMemo } from 'react';
import { Eraser, Gauge, Music4, Volume2 } from 'lucide-react';
import { TONICS, swaraFullLabel, swaraSymbol } from '../engine/swaraMapping';
import { useAudioEngine, useTonic } from '../hooks/useAudioEngine';
import { useRagamStore } from '../store/progressStore';
import Harmonium from '../components/Harmonium/Harmonium';
import TanpuraControls from '../components/Tanpura/TanpuraControls';

const OCTAVES = [
  { value: -1, label: 'Mandra (low)', short: 'Mandra' },
  { value: 0, label: 'Madhya (middle)', short: 'Madhya' },
  { value: 1, label: 'Taar (high)', short: 'Taar' },
];

export default function HarmoniumStudio() {
  const { tonic, setTonicId } = useTonic();
  const { harmoniumVolume, setHarmoniumVolume } = useAudioEngine();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const setOctaveShift = useRagamStore((s) => s.setOctaveShift);
  const recentNotes = useRagamStore((s) => s.recentNotes);
  const clearRecentNotes = useRagamStore((s) => s.clearRecentNotes);

  const elapsed = useMemo(() => {
    if (recentNotes.length === 0) return null;
    const first = recentNotes[recentNotes.length - 1].startTime;
    return (n: number) => {
      const s = Math.round((n - first) / 1000);
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    };
  }, [recentNotes]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-saffron-deep">Harmonium Studio</p>
      <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">Your instrument</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        A reed harmonium, synthesised live in your browser — no samples, no waiting.
        Choose your Sa, pick an octave, start the tanpura if you wish, and play. Hold a key to sustain;
        slide across keys to glide.
      </p>

      {/* control deck */}
      <section aria-label="Harmonium settings" className="mt-7 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-parchment bg-[#fffdf6] p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-serif text-lg text-ink">
            <Music4 className="h-5 w-5 text-saffron-deep" aria-hidden /> Tonic — your Sa
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Tonic Sa pitch">
            {TONICS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={tonic.id === t.id}
                onClick={() => setTonicId(t.id)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  tonic.id === t.id
                    ? 'bg-midnight text-white shadow-sm'
                    : 'border border-parchment bg-ivory text-ink-soft hover:border-gold hover:text-ink'
                }`}
              >
                Sa = {t.western.replace('4', '')}
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-sm text-ink-soft">
            Madhya Sa is <strong className="text-ink">{tonic.hz} Hz</strong> ({tonic.western}). {tonic.hint}.
            Every swara, phrase and the tanpura retune instantly to this Sa.
          </p>
        </div>

        <div className="rounded-2xl border border-parchment bg-[#fffdf6] p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-serif text-lg text-ink">
            <Gauge className="h-5 w-5 text-saffron-deep" aria-hidden /> Octave &amp; volume
          </h2>
          <div className="mt-3 flex overflow-hidden rounded-full border border-gold-soft" role="radiogroup" aria-label="Keyboard octave">
            {OCTAVES.map((o) => (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={octaveShift === o.value}
                onClick={() => setOctaveShift(o.value)}
                className={`flex-1 px-3 py-2 text-sm font-medium transition-colors ${
                  octaveShift === o.value ? 'bg-indigo-deep text-white' : 'bg-ivory text-ink-soft hover:bg-paper'
                }`}
              >
                {o.short}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            {OCTAVES.find((o) => o.value === octaveShift)?.label} register — the whole keyboard shifts.
          </p>
          <label className="mt-3 block">
            <span className="mb-1 flex items-center gap-1.5 text-sm font-medium text-ink">
              <Volume2 className="h-4 w-4 text-saffron-deep" aria-hidden /> Harmonium volume
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={harmoniumVolume}
              onChange={(e) => setHarmoniumVolume(Number(e.target.value))}
              className="w-full accent-[#c97b2d]"
              aria-label="Harmonium volume"
            />
          </label>
        </div>

        <TanpuraControls />
      </section>

      {/* the instrument */}
      <section aria-label="Play the harmonium" className="mt-6 rounded-3xl border border-parchment bg-gradient-to-b from-[#fffdf6] to-paper p-5 shadow-sm sm:p-7">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-2xl text-ink">Play</h2>
          <p className="text-sm text-ink-soft">
            Sa = {tonic.western} · <span className="font-hindi">सा</span> · komal swaras in indigo-blue raised keys, tivra Ma in gold-brown
          </p>
        </div>
        <Harmonium />
        <p className="mt-3 text-center text-xs text-ink-soft">
          Audio begins on your first played note (browsers require a gesture). Nothing plays by itself.
        </p>
      </section>

      {/* note-event log */}
      <section aria-labelledby="notes-heading" className="mt-6 rounded-3xl border border-parchment bg-[#fffdf6] p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="notes-heading" className="font-serif text-xl text-ink">What you played</h2>
          <button
            type="button"
            onClick={clearRecentNotes}
            disabled={recentNotes.length === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-parchment bg-ivory px-3.5 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:border-gold hover:text-ink disabled:opacity-40"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden /> Clear log
          </button>
        </div>
        <p className="mt-1 text-sm text-ink-soft">
          Every note is tracked — swara, frequency, start time and how long you held it — the same record ear training uses to score you.
        </p>
        {recentNotes.length === 0 ? (
          <p className="mt-4 rounded-xl bg-paper/60 px-4 py-6 text-center text-sm text-ink-soft">
            Nothing yet. Press a key — your playing will appear here, newest first.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-parchment text-xs uppercase tracking-wide text-ink-soft">
                  <th className="py-2 pr-3 font-semibold">#</th>
                  <th className="py-2 pr-3 font-semibold">Swara</th>
                  <th className="py-2 pr-3 font-semibold">Frequency</th>
                  <th className="py-2 pr-3 font-semibold">Played at</th>
                  <th className="py-2 pr-3 font-semibold">Held for</th>
                  <th className="py-2 font-semibold">From</th>
                </tr>
              </thead>
              <tbody>
                {recentNotes.map((n) => (
                  <tr key={n.id} className="border-b border-paper">
                    <td className="py-2 pr-3 text-ink-soft">{n.sequenceIndex + 1}</td>
                    <td className="py-2 pr-3">
                      <span className="font-serif text-base font-semibold text-ink">{swaraSymbol(n.swara)}</span>{' '}
                      <span className="text-ink-soft">{swaraFullLabel(n.swara)}</span>
                    </td>
                    <td className="py-2 pr-3 tabular-nums text-ink">{n.frequency} Hz</td>
                    <td className="py-2 pr-3 tabular-nums text-ink">{elapsed ? elapsed(n.startTime) : '0:00'}</td>
                    <td className="py-2 pr-3 tabular-nums text-ink">
                      {n.durationMs === undefined ? <span className="text-saffron-deep">sounding…</span> : `${(n.durationMs / 1000).toFixed(2)} s`}
                    </td>
                    <td className="py-2 capitalize text-ink-soft">{n.source.replace('-key', ' key')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
