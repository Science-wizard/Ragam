/**
 * Āroha/Avaroha player (README §6B): interactive tiles plus
 * play-ascending, play-descending, play-both at slow/normal tempo.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronsUpDown, Square } from 'lucide-react';
import { playPhrase, stopPhrasePlayback, type Tempo } from '../../engine/phrasePlayer';
import { useTonic } from '../../hooks/useAudioEngine';
import { useRagamStore } from '../../store/progressStore';
import SwarTiles from '../SwarTiles/SwarTiles';
import type { Raga } from '../../types/raga';

type SequenceId = 'aroha' | 'avaroha' | 'both' | null;

export default function RagaPlayer({
  raga,
  onFirstPlay,
}: {
  raga: Raga;
  onFirstPlay?: () => void;
}) {
  const { tonic } = useTonic();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const [playing, setPlaying] = useState<SequenceId>(null);
  const [activeAroha, setActiveAroha] = useState<number | null>(null);
  const [activeAvaroha, setActiveAvaroha] = useState<number | null>(null);
  const [tempo, setTempo] = useState<Tempo>('normal');
  const stopRef = useRef<(() => void) | null>(null);

  const stopAll = useCallback(() => {
    stopRef.current?.();
    setPlaying(null);
    setActiveAroha(null);
    setActiveAvaroha(null);
  }, []);

  useEffect(() => stopsOnUnmountOnly(stopAll), [stopAll]);

  const play = (id: Exclude<SequenceId, null>) => {
    onFirstPlay?.();
    stopAll();
    let swaras: string[];
    if (id === 'aroha') swaras = raga.aroha;
    else if (id === 'avaroha') swaras = raga.avaroha;
    else swaras = [...raga.aroha, ...raga.avaroha.slice(1)];

    setPlaying(id);
    stopRef.current = playPhrase(swaras, {
      tonicHz: tonic.hz,
      octaveShift,
      tempo,
      onNote: (i) => {
        if (id === 'aroha') setActiveAroha(i);
        else if (id === 'avaroha') setActiveAvaroha(i);
        else if (i < raga.aroha.length) setActiveAroha(i);
        else {
          setActiveAroha(null);
          setActiveAvaroha(i - raga.aroha.length + 1);
        }
      },
      onDone: () => {
        setPlaying(null);
        setActiveAroha(null);
        setActiveAvaroha(null);
      },
    });
  };

  const btn =
    'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors disabled:opacity-50';
  const btnIdle = 'border-gold-soft bg-ivory text-ink hover:border-saffron hover:text-saffron-deep';
  const btnActive = 'border-saffron bg-saffron text-white';

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-serif text-lg text-ink">Āroha <span className="text-sm text-ink-soft">(ascending)</span></h4>
          <button
            type="button"
            onClick={() => (playing === 'aroha' ? stopAll() : play('aroha'))}
            aria-pressed={playing === 'aroha'}
            className={`${btn} ${playing === 'aroha' ? btnActive : btnIdle}`}
          >
            {playing === 'aroha' ? <Square className="h-3.5 w-3.5" /> : <ArrowUp className="h-3.5 w-3.5" />}
            {playing === 'aroha' ? 'Stop' : 'Play ascending'}
          </button>
        </div>
        <SwarTiles swaras={raga.aroha} activeIndex={activeAroha} ariaLabelPrefix={`${raga.name} aroha`} />
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-serif text-lg text-ink">Avaroha <span className="text-sm text-ink-soft">(descending)</span></h4>
          <button
            type="button"
            onClick={() => (playing === 'avaroha' ? stopAll() : play('avaroha'))}
            aria-pressed={playing === 'avaroha'}
            className={`${btn} ${playing === 'avaroha' ? btnActive : btnIdle}`}
          >
            {playing === 'avaroha' ? <Square className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}
            {playing === 'avaroha' ? 'Stop' : 'Play descending'}
          </button>
        </div>
        <SwarTiles swaras={raga.avaroha} activeIndex={activeAvaroha} ariaLabelPrefix={`${raga.name} avaroha`} />
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-parchment pt-4">
        <button
          type="button"
          onClick={() => (playing === 'both' ? stopAll() : play('both'))}
          aria-pressed={playing === 'both'}
          className={`${btn} ${playing === 'both' ? btnActive : 'border-midnight bg-midnight text-white hover:bg-indigo-deep'}`}
        >
          {playing === 'both' ? <Square className="h-3.5 w-3.5" /> : <ChevronsUpDown className="h-3.5 w-3.5" />}
          Play both together
        </button>

        <div className="flex items-center gap-1 rounded-full border border-gold-soft p-1" role="group" aria-label="Playback tempo">
          {(['slow', 'normal'] as Tempo[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTempo(t)}
              aria-pressed={tempo === t}
              className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors ${tempo === t ? 'bg-indigo-deep text-white' : 'text-ink-soft hover:text-ink'}`}
            >
              {t} {t === 'slow' ? '· 0.68s/note' : '· 0.42s/note'}
            </button>
          ))}
        </div>
        <span className="text-xs text-ink-soft">Tap any tile to hear that swara at your Sa.</span>
      </div>
    </div>
  );
}

function stopsOnUnmountOnly(stopAll: () => void) {
  return () => {
    stopPhrasePlayback();
    stopAll();
  };
}
