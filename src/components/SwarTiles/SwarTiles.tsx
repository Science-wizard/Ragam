/**
 * Interactive sargam tiles (README §6). Each tile plays its swara on
 * click, shows the sargam symbol + name, and can display playback
 * highlight, ear-training feedback states, or hidden placeholders.
 */
import { swaraFullLabel, swaraInfo, swaraShortLabel, swaraSymbol } from '../../engine/swaraMapping';
import { useHarmonium } from '../../hooks/useHarmonium';
import type { SwaraToken } from '../../types/raga';

export type TileStatus = 'correct' | 'octave' | 'wrong' | 'missing' | undefined;

interface SwarTilesProps {
  swaras: SwaraToken[];
  activeIndex?: number | null;
  statuses?: TileStatus[];
  /** hide the swaras (Level-2 ear training): shows ? tiles */
  hidden?: boolean;
  onTilePlayed?: (token: SwaraToken, index: number) => void;
  size?: 'md' | 'sm';
  ariaLabelPrefix?: string;
}

export default function SwarTiles({
  swaras,
  activeIndex = null,
  statuses,
  hidden = false,
  onTilePlayed,
  size = 'md',
  ariaLabelPrefix = 'Swara',
}: SwarTilesProps) {
  const { tap } = useHarmonium();

  const handle = (token: SwaraToken, index: number) => {
    if (hidden) return;
    tap(token, 'swar-tile');
    onTilePlayed?.(token, index);
  };

  const dims =
    size === 'md'
      ? 'min-w-[3.4rem] px-2 py-2.5'
      : 'min-w-[2.7rem] px-1.5 py-1.5';

  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${ariaLabelPrefix} tiles`}>
      {swaras.map((token, i) => {
        const info = swaraInfo(token);
        const status = statuses?.[i];
        const isActive = activeIndex === i;
        const statusRing =
          status === 'correct'
            ? 'ring-2 ring-emerald-600 bg-emerald-50'
            : status === 'octave'
              ? 'ring-2 ring-amber-500 bg-amber-50'
              : status === 'wrong'
                ? 'ring-2 ring-red-500 bg-red-50'
                : status === 'missing'
                  ? 'border-dashed opacity-60'
                  : '';

        if (hidden) {
          return (
            <div
              key={i}
              aria-label={`${ariaLabelPrefix} hidden note ${i + 1}`}
              className={`${dims} flex flex-col items-center justify-center rounded-lg border border-parchment bg-paper text-ink-soft`}
            >
              <span className={`font-serif ${size === 'md' ? 'text-xl' : 'text-base'}`}>?</span>
              <span className="text-[10px] uppercase tracking-wide">note {i + 1}</span>
            </div>
          );
        }

        return (
          <button
            key={i}
            type="button"
            onClick={() => handle(token, i)}
            aria-label={`${ariaLabelPrefix} ${i + 1}: ${swaraFullLabel(token)}`}
            aria-current={isActive}
            className={`${dims} flex flex-col items-center justify-center rounded-lg border transition-all duration-150 ${
              isActive
                ? 'z-10 scale-[1.07] border-saffron bg-saffron text-white shadow-md'
                : info.kind === 'tivra'
                  ? 'border-saffron/50 bg-[#fdf3e3] text-saffron-deep hover:border-saffron hover:bg-[#fbe9cf]'
                  : info.kind === 'komal'
                    ? 'border-indigo-soft/40 bg-[#eef0f8] text-indigo-deep hover:border-indigo-soft hover:bg-[#e2e6f5]'
                    : 'border-parchment bg-[#fffdf6] text-ink hover:border-gold hover:bg-paper'
            } ${statusRing}`}
          >
            <span className={`font-serif font-semibold leading-none ${size === 'md' ? 'text-xl' : 'text-base'}`}>
              {swaraSymbol(token)}
            </span>
            <span className={`mt-1 text-[10px] font-medium uppercase tracking-wide ${isActive ? 'text-white/90' : 'text-ink-soft'}`}>
              {swaraShortLabel(token)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
