/**
 * Tanpura React binding. Starting happens inside the click handler
 * (a real user gesture); toggling tonic or Pa/Ma while running
 * retunes the engine in place — the drone never drops.
 */
import { useCallback, useEffect } from 'react';
import { tanpuraEngine } from '../engine/tanpura';
import { useRagamStore } from '../store/progressStore';
import { useTonic } from './useAudioEngine';

export function useTanpura() {
  const { tonic } = useTonic();
  const tanpuraOn = useRagamStore((s) => s.tanpuraOn);
  const setTanpuraOn = useRagamStore((s) => s.setTanpuraOn);
  const tanpuraUseMa = useRagamStore((s) => s.tanpuraUseMa);
  const setTanpuraUseMa = useRagamStore((s) => s.setTanpuraUseMa);
  const tanpuraVolume = useRagamStore((s) => s.tanpuraVolume);
  const setTanpuraVolume = useRagamStore((s) => s.setTanpuraVolume);

  const toggle = useCallback(() => {
    if (tanpuraOn) {
      tanpuraEngine.stop();
      setTanpuraOn(false);
    } else {
      // inside the gesture handler — allowed to create/resume audio
      tanpuraEngine.start(tonic.hz, tanpuraUseMa, tanpuraVolume);
      setTanpuraOn(true);
    }
  }, [tanpuraOn, tonic.hz, tanpuraUseMa, tanpuraVolume, setTanpuraOn]);

  // retune live when tonic or Pa/Ma choice changes while running
  useEffect(() => {
    if (tanpuraOn) tanpuraEngine.retune(tonic.hz, tanpuraUseMa);
  }, [tonic.hz, tanpuraUseMa, tanpuraOn]);

  const changeVolume = useCallback(
    (v: number) => {
      setTanpuraVolume(v);
      tanpuraEngine.setLevel(v);
    },
    [setTanpuraVolume],
  );

  const toggleMa = useCallback(() => setTanpuraUseMa(!tanpuraUseMa), [tanpuraUseMa, setTanpuraUseMa]);

  return { tanpuraOn, toggle, tanpuraUseMa, toggleMa, tanpuraVolume, changeVolume, tonic };
}
