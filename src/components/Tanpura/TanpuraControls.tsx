/**
 * Persistent tanpura controls (README §4).
 * Compact = header toggle. Full = card with volume + Pa/Ma choice.
 * The drone pattern is Sa–Pa–Sa–Sa, or Sa–Ma–Sa–Sa when Ma is chosen
 * (appropriate for ragas that avoid Pa).
 */
import { Pause, Play, Volume2, Waves } from 'lucide-react';
import { useTanpura } from '../../hooks/useTanpura';

export function TanpuraToggleButton() {
  const { tanpuraOn, toggle } = useTanpura();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={tanpuraOn}
      aria-label={tanpuraOn ? 'Stop tanpura drone' : 'Start tanpura drone'}
      className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
        tanpuraOn
          ? 'border-saffron bg-saffron text-white shadow-sm'
          : 'border-gold-soft bg-paper/70 text-ink hover:border-saffron hover:text-saffron-deep'
      }`}
    >
      {tanpuraOn && (
        <span className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5" aria-hidden>
          <span className="absolute h-full w-full animate-pulse-ring rounded-full bg-saffron" />
        </span>
      )}
      {tanpuraOn ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      <span className="hidden sm:inline">Tanpura</span>
      <span className="sm:hidden">Drone</span>
    </button>
  );
}

export default function TanpuraControls() {
  const { tanpuraOn, toggle, tanpuraUseMa, toggleMa, tanpuraVolume, changeVolume, tonic } =
    useTanpura();

  return (
    <div className="rounded-2xl border border-gold-soft/70 bg-paper/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`flex h-11 w-11 items-center justify-center rounded-full ${tanpuraOn ? 'bg-saffron text-white' : 'bg-parchment text-ink-soft'}`}>
            <Waves className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h3 className="font-serif text-lg leading-tight text-ink">Tanpura drone</h3>
            <p className="text-sm text-ink-soft">
              {tanpuraUseMa ? 'Sa – Ma – Sa – Sa' : 'Sa – Pa – Sa – Sa'} · Sa = {tonic.western} ({tonic.label})
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={tanpuraOn}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${
            tanpuraOn ? 'bg-maroon hover:bg-[#5d2231]' : 'bg-saffron hover:bg-saffron-deep'
          }`}
        >
          {tanpuraOn ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {tanpuraOn ? 'Stop drone' : 'Start drone'}
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink">
            <Volume2 className="h-4 w-4 text-saffron-deep" aria-hidden /> Drone volume
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={tanpuraVolume}
            onChange={(e) => changeVolume(Number(e.target.value))}
            className="w-full accent-[#c97b2d]"
            aria-label="Tanpura volume"
          />
        </label>

        <div>
          <span className="mb-1.5 block text-sm font-medium text-ink">Second string</span>
          <div className="flex overflow-hidden rounded-full border border-gold-soft" role="group" aria-label="Tanpura second string: Pa or Ma">
            <button
              type="button"
              onClick={() => tanpuraUseMa && toggleMa()}
              aria-pressed={!tanpuraUseMa}
              className={`flex-1 px-3 py-1.5 text-sm font-medium transition-colors ${!tanpuraUseMa ? 'bg-indigo-deep text-white' : 'bg-ivory text-ink-soft hover:bg-paper'}`}
            >
              Pa (most ragas)
            </button>
            <button
              type="button"
              onClick={() => !tanpuraUseMa && toggleMa()}
              aria-pressed={tanpuraUseMa}
              className={`flex-1 px-3 py-1.5 text-sm font-medium transition-colors ${tanpuraUseMa ? 'bg-indigo-deep text-white' : 'bg-ivory text-ink-soft hover:bg-paper'}`}
            >
              Ma (Pa-avoiding ragas)
            </button>
          </div>
          <p className="mt-1 text-xs text-ink-soft">
            Use Ma for Marwa and Puriya, where Pa is omitted.
          </p>
        </div>
      </div>
    </div>
  );
}
