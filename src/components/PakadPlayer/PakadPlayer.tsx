/**
 * Pakad & characteristic-phrase player (README §6C).
 * Listen, repeat (×2), slow it down, then reproduce on the harmonium
 * below — the page embeds a compact harmonium for exactly that.
 */
import { useCallback, useEffect, useState } from 'react';
import { Play, Repeat, Square } from 'lucide-react';
import { playPhrase, stopPhrasePlayback, type Tempo } from '../../engine/phrasePlayer';
import { useTonic } from '../../hooks/useAudioEngine';
import { useRagamStore } from '../../store/progressStore';
import Harmonium from '../Harmonium/Harmonium';
import SwarTiles from '../SwarTiles/SwarTiles';
import type { Raga, SwaraToken } from '../../types/raga';

interface PlayingState {
  key: string;
  index: number;
}

export default function PakadPlayer({
  raga,
  onFirstPlay,
  onHarmoniumPlayed,
}: {
  raga: Raga;
  onFirstPlay?: () => void;
  onHarmoniumPlayed?: () => void;
}) {
  const { tonic } = useTonic();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const [playing, setPlaying] = useState<PlayingState | null>(null);
  const [tempo, setTempo] = useState<Tempo>('normal');

  useEffect(
    () => () => {
      stopPhrasePlayback();
      setPlaying(null);
    },
    [],
  );

  const play = useCallback(
    (key: string, swaras: SwaraToken[], repeat = false) => {
      onFirstPlay?.();
      stopPhrasePlayback();
      const seq = repeat ? [...swaras, ...swaras] : swaras;
      setPlaying({ key, index: -1 });
      playPhrase(seq, {
        tonicHz: tonic.hz,
        octaveShift,
        tempo,
        onNote: (i) => setPlaying({ key, index: repeat ? i % swaras.length : i }),
        onDone: () => setPlaying(null),
      });
    },
    [tonic.hz, octaveShift, tempo, onFirstPlay],
  );

  const stop = useCallback(() => {
    stopPhrasePlayback();
    setPlaying(null);
  }, []);

  const playButton = (key: string, swaras: SwaraToken[], label: string) => {
    const isThis = playing?.key === key;
    return (
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => (isThis ? stop() : play(key, swaras))}
          aria-pressed={isThis}
          aria-label={isThis ? `Stop ${label}` : `Play ${label}`}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
            isThis ? 'bg-saffron text-white' : 'border border-gold-soft bg-ivory text-ink hover:border-saffron hover:text-saffron-deep'
          }`}
        >
          {isThis ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {isThis ? 'Stop' : 'Play'}
        </button>
        <button
          type="button"
          onClick={() => play(key, swaras, true)}
          aria-label={`Repeat ${label} twice`}
          title="Repeat twice"
          className="inline-flex items-center gap-1 rounded-full border border-gold-soft bg-ivory px-2.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-saffron hover:text-saffron-deep"
        >
          <Repeat className="h-3.5 w-3.5" /> ×2
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-7">
      <div className="rounded-2xl border border-gold-soft/80 bg-paper/50 p-4 sm:p-5">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-serif text-lg text-ink">Pakad — the raga's fingerprint</h4>
          {playButton('pakad', raga.pakad, 'pakad')}
        </div>
        <p className="mb-3 text-sm text-ink-soft">{raga.pakadLabel}</p>
        <SwarTiles
          swaras={raga.pakad}
          activeIndex={playing?.key === 'pakad' ? playing.index : null}
          ariaLabelPrefix={`${raga.name} pakad`}
        />
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-ink-soft">Tempo</span>
          <div className="flex items-center gap-1 rounded-full border border-gold-soft p-1" role="group" aria-label="Phrase tempo">
            {(['slow', 'normal'] as Tempo[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTempo(t)}
                aria-pressed={tempo === t}
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors ${tempo === t ? 'bg-indigo-deep text-white' : 'text-ink-soft hover:text-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {raga.characteristicPhrases.map((phrase) => {
          const key = phrase.id;
          return (
            <div key={phrase.id} className="border-t border-parchment pt-4">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
                <h5 className="font-serif text-base text-ink">{phrase.label}</h5>
                {playButton(key, phrase.swaras, phrase.label)}
              </div>
              <p className="mb-2.5 text-sm text-ink-soft">{phrase.description}</p>
              <SwarTiles
                swaras={phrase.swaras}
                activeIndex={playing?.key === key ? playing.index : null}
                ariaLabelPrefix={`${raga.name} ${phrase.label}`}
              />
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-parchment bg-[#fffdf6] p-4">
        <h5 className="mb-1 font-serif text-base text-ink">Now play it back yourself</h5>
        <p className="mb-3 text-sm text-ink-soft">
          Use this harmonium to reproduce the pakad. Listen first, then play — ears before eyes.
        </p>
        <Harmonium compact showKeyHints={false} onNote={() => onHarmoniumPlayed?.()} />
      </div>
    </div>
  );
}
