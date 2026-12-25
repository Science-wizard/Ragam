/**
 * Harmonium voice — a reed-inspired synth voice (README §3).
 *
 * Each note = two detuned sawtooths (the beating between a reed pair)
 * + a sine octave harmonic, through a low-pass whose cutoff tracks the
 * fundamental, with a soft attack (~30 ms) and a ~220 ms release so
 * notes never click. Voices are held while the key is held, so the
 * instrument sustains like real bellows-driven reeds.
 */
import { audioEngine } from './audioEngine';

interface Voice {
  oscillators: OscillatorNode[];
  gain: GainNode;
  filter: BiquadFilterNode;
}

const voices = new Map<string, Voice>();

function voiceKey(token: string, frequency: number): string {
  return `${token}@${Math.round(frequency)}`;
}

export function harmoniumNoteOn(token: string, frequency: number): void {
  const ctx = audioEngine.ensure();
  const output = audioEngine.harmoniumOutput;
  if (!output) return;

  const key = voiceKey(token, frequency);
  if (voices.has(key)) return; // already sounding

  const t = ctx.currentTime;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = Math.min(2600, Math.max(700, frequency * 6));
  filter.Q.value = 0.6;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.9, t + 0.035); // gentle reed attack
  gain.gain.exponentialRampToValueAtTime(0.72, t + 0.16); // settle to sustain

  filter.connect(gain);
  gain.connect(output);

  const oscillators: OscillatorNode[] = [];

  const sawA = ctx.createOscillator();
  sawA.type = 'sawtooth';
  sawA.frequency.value = frequency;

  const sawB = ctx.createOscillator();
  sawB.type = 'sawtooth';
  sawB.frequency.value = frequency;
  sawB.detune.value = 5; // reed-pair beating

  const sawBGain = ctx.createGain();
  sawBGain.gain.value = 0.55;

  const octave = ctx.createOscillator();
  octave.type = 'sine';
  octave.frequency.value = frequency * 2;
  const octaveGain = ctx.createGain();
  octaveGain.gain.value = 0.16;

  const fifth = ctx.createOscillator();
  fifth.type = 'sine';
  fifth.frequency.value = frequency * 3;
  const fifthGain = ctx.createGain();
  fifthGain.gain.value = 0.05;

  sawA.connect(filter);
  sawB.connect(sawBGain);
  sawBGain.connect(filter);
  octave.connect(octaveGain);
  octaveGain.connect(filter);
  fifth.connect(fifthGain);
  fifthGain.connect(filter);

  oscillators.push(sawA, sawB, octave, fifth);
  oscillators.forEach((o) => o.start(t));

  voices.set(key, { oscillators, gain, filter });
}

export function harmoniumNoteOff(token: string, frequency: number): void {
  const ctx = audioEngine.context;
  if (!ctx) return;
  const key = voiceKey(token, frequency);
  const voice = voices.get(key);
  if (!voice) return;
  voices.delete(key);

  const t = ctx.currentTime;
  voice.gain.gain.cancelScheduledValues(t);
  voice.gain.gain.setTargetAtTime(0.0001, t, 0.07); // smooth ~220ms release
  const stopAt = t + 0.35;
  voice.oscillators.forEach((o) => {
    try {
      o.stop(stopAt);
    } catch {
      /* already stopped */
    }
  });
  window.setTimeout(() => {
    voice.oscillators.forEach((o) => o.disconnect());
    voice.filter.disconnect();
    voice.gain.disconnect();
  }, 500);
}

/** Play a note for a fixed duration (phrase/scale playback). */
export function harmoniumPlayShort(
  token: string,
  frequency: number,
  durationSeconds: number,
): void {
  harmoniumNoteOn(token, frequency);
  window.setTimeout(
    () => harmoniumNoteOff(token, frequency),
    Math.max(80, durationSeconds * 1000),
  );
}

export function harmoniumStopAll(): void {
  [...voices.keys()].forEach((key) => {
    const [token, freq] = key.split('@');
    harmoniumNoteOff(token, Number(freq));
  });
}

export function harmoniumActiveVoices(): number {
  return voices.size;
}
