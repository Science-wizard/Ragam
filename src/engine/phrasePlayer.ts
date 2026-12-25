/**
 * PhrasePlayer — plays an ordered swara sequence on the harmonium
 * engine with a highlight callback. Used for aroha/avaroha, pakad,
 * characteristic phrases and ear-training prompts.
 *
 * Playback is timer-driven (not sample-accurate scheduling) which is
 * perfectly adequate at phrase tempi (350–700 ms per note) and keeps
 * cancellation trivial and robust.
 */
import { audioEngine } from './audioEngine';
import { harmoniumPlayShort } from './harmonium';
import { swaraFrequency } from './swaraMapping';
import type { SwaraToken } from '../types/raga';

export type Tempo = 'slow' | 'normal';

export const TEMPO_MS: Record<Tempo, number> = {
  slow: 680,
  normal: 420,
};

export interface PhrasePlaybackOptions {
  tonicHz: number;
  octaveShift?: number;
  tempo?: Tempo;
  intervalMs?: number;
  onNote?: (index: number, token: SwaraToken) => void;
  onDone?: () => void;
}

let activeTimers: number[] = [];
let playbackId = 0;

export function stopPhrasePlayback(): void {
  playbackId += 1;
  activeTimers.forEach((t) => window.clearTimeout(t));
  activeTimers = [];
}

export function isPhrasePlaying(): boolean {
  return activeTimers.length > 0;
}

/** Play a full sequence. Returns a stop function. */
export function playPhrase(
  swaras: SwaraToken[],
  options: PhrasePlaybackOptions,
): () => void {
  stopPhrasePlayback();
  const id = playbackId;
  audioEngine.ensure();

  const interval = options.intervalMs ?? TEMPO_MS[options.tempo ?? 'normal'];
  const octaveShift = options.octaveShift ?? 0;

  swaras.forEach((token, i) => {
    const timer = window.setTimeout(() => {
      if (playbackId !== id) return;
      const freq = swaraFrequency(token, options.tonicHz, octaveShift);
      harmoniumPlayShort(token, freq, interval / 1000);
      options.onNote?.(i, token);
    }, i * interval);
    activeTimers.push(timer);
  });

  const endTimer = window.setTimeout(() => {
    if (playbackId !== id) return;
    activeTimers = [];
    options.onDone?.();
  }, swaras.length * interval + 60);
  activeTimers.push(endTimer);

  return () => {
    if (playbackId === id) stopPhrasePlayback();
  };
}
