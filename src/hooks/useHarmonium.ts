/**
 * Imperative harmonium helpers for non-keyboard surfaces
 * (swara tiles, phrase buttons): play a single swara and record a
 * MIDI-like note event (README §7: swara, frequency, start, duration,
 * sequence position).
 */
import { useCallback, useRef } from 'react';
import { audioEngine } from '../engine/audioEngine';
import { harmoniumNoteOff, harmoniumNoteOn } from '../engine/harmonium';
import { swaraFrequency } from '../engine/swaraMapping';
import { useRagamStore } from '../store/progressStore';
import { useTonic } from './useAudioEngine';
import type { NoteEvent, SwaraToken } from '../types/raga';

export function useHarmonium() {
  const { tonic } = useTonic();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const recordNote = useRagamStore((s) => s.recordNote);
  const updateNoteEnd = useRagamStore((s) => s.updateNoteEnd);
  const sequenceRef = useRef(0);
  const activeStarts = useRef(new Map<string, { id: string; start: number }>());

  const frequencyFor = useCallback(
    (token: SwaraToken) => swaraFrequency(token, tonic.hz, octaveShift),
    [tonic.hz, octaveShift],
  );

  const noteOn = useCallback(
    (token: SwaraToken, source: NoteEvent['source'] = 'harmonium-key') => {
      audioEngine.ensure();
      const freq = frequencyFor(token);
      harmoniumNoteOn(token, freq);
      const now = performance.now();
      const id = `${now}-${sequenceRef.current}`;
      activeStarts.current.set(token, { id, start: now });
      recordNote({
        id,
        swara: token,
        frequency: Math.round(freq * 10) / 10,
        startTime: now,
        sequenceIndex: sequenceRef.current++,
        source,
      });
      return freq;
    },
    [frequencyFor, recordNote],
  );

  const noteOff = useCallback(
    (token: SwaraToken) => {
      const freq = frequencyFor(token);
      harmoniumNoteOff(token, freq);
      const active = activeStarts.current.get(token);
      if (active) {
        const end = performance.now();
        updateNoteEnd(active.id, end, Math.round(end - active.start));
        activeStarts.current.delete(token);
      }
    },
    [frequencyFor, updateNoteEnd],
  );

  /** Short tap: on + auto-off (tile clicks). */
  const tap = useCallback(
    (token: SwaraToken, source: NoteEvent['source'] = 'swar-tile', ms = 520) => {
      noteOn(token, source);
      window.setTimeout(() => noteOff(token), ms);
    },
    [noteOn, noteOff],
  );

  return { noteOn, noteOff, tap, frequencyFor, tonic, octaveShift };
}
