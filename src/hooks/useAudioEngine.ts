/**
 * Thin React binding over the audio engine singleton + settings.
 * Components call startAudio() from user gestures (click/keydown).
 */
import { useCallback, useEffect } from 'react';
import { audioEngine } from '../engine/audioEngine';
import { TONICS } from '../engine/swaraMapping';
import { useRagamStore } from '../store/progressStore';

export function useTonic() {
  const tonicId = useRagamStore((s) => s.tonicId);
  const setTonicId = useRagamStore((s) => s.setTonicId);
  const tonic = TONICS.find((t) => t.id === tonicId) ?? TONICS[1];
  return { tonic, setTonicId };
}

export function useAudioEngine() {
  const harmoniumVolume = useRagamStore((s) => s.harmoniumVolume);
  const setHarmoniumVolume = useRagamStore((s) => s.setHarmoniumVolume);

  const startAudio = useCallback(() => audioEngine.ensure(), []);

  useEffect(() => {
    audioEngine.setHarmoniumVolume(harmoniumVolume);
  }, [harmoniumVolume]);

  return { startAudio, harmoniumVolume, setHarmoniumVolume };
}
