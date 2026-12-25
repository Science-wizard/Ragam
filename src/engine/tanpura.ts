/**
 * Tanpura drone (README §4).
 *
 * Pattern: Sa – Pa – Sa – Sa (or Sa – Ma – Sa – Sa when Ma replaces Pa,
 * for ragas that avoid Pa). Frequencies are relative to madhya Sa:
 *   mandra Sa = tonic / 2,  Pa above it = tonic × 3/4,  Ma = tonic × 2/3,
 *   madhya Sa = tonic.
 *
 * Each pluck synthesises a string: sawtooth partials 1–7 with decaying
 * gains through a low-pass, struck with a 4 ms attack and a ~2.5 s
 * exponential decay, so successive plucks overlap into a resonant wash
 * rather than a looped sine. A lookahead scheduler (250 ms timer,
 * 900 ms horizon) keeps pluck timing musical.
 */
import { audioEngine } from './audioEngine';

const PLUCK_INTERVAL = 0.62; // seconds between plucks

class TanpuraEngine {
  private running = false;
  private timer: number | null = null;
  private nextPluckTime = 0;
  private step = 0;
  private tonicHz = 277.18;
  private useMa = false;
  private level = 0.5;

  isRunning(): boolean {
    return this.running;
  }

  private patternFrequencies(): number[] {
    const t = this.tonicHz;
    const second = this.useMa ? t * (2 / 3) : t * (3 / 4);
    return [t / 2, second, t, t];
  }

  private pluck(frequency: number, when: number): void {
    const ctx = audioEngine.context;
    const output = audioEngine.tanpuraOutput;
    if (!ctx || !output) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = Math.min(3200, frequency * 9);
    filter.Q.value = 0.8;
    filter.connect(output);

    const partialGains = [1, 0.58, 0.34, 0.2, 0.11, 0.065, 0.035];
    const stops: OscillatorNode[] = [];

    partialGains.forEach((g, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sawtooth' : 'sine';
      osc.frequency.value = frequency * (i + 1);
      if (i === 0) osc.detune.value = 3;

      const og = ctx.createGain();
      // pluck envelope: fast attack, long exponential decay
      og.gain.setValueAtTime(0.0001, when);
      og.gain.exponentialRampToValueAtTime(g * 0.34, when + 0.005);
      og.gain.exponentialRampToValueAtTime(g * 0.34 * 0.55, when + 0.35);
      og.gain.exponentialRampToValueAtTime(0.0001, when + 2.6);

      osc.connect(og);
      og.connect(filter);
      osc.start(when);
      osc.stop(when + 2.8);
      stops.push(osc);
    });

    window.setTimeout(() => {
      stops.forEach((o) => o.disconnect());
      filter.disconnect();
    }, 3200);
  }

  private tick = (): void => {
    const ctx = audioEngine.context;
    if (!ctx || !this.running) return;
    while (this.nextPluckTime < ctx.currentTime + 0.9) {
      const freqs = this.patternFrequencies();
      this.pluck(freqs[this.step % 4], this.nextPluckTime);
      this.nextPluckTime += PLUCK_INTERVAL;
      this.step += 1;
    }
  };

  start(tonicHz: number, useMa: boolean, level: number): void {
    const ctx = audioEngine.ensure();
    this.tonicHz = tonicHz;
    this.useMa = useMa;
    this.level = level;
    audioEngine.setTanpuraVolume(level, 0.6);
    if (this.running) return;
    this.running = true;
    this.step = 0;
    this.nextPluckTime = ctx.currentTime + 0.08;
    this.tick();
    this.timer = window.setInterval(this.tick, 250);
  }

  /** Change tonic / Pa-vs-Ma choice while running (applies next pluck). */
  retune(tonicHz: number, useMa: boolean): void {
    this.tonicHz = tonicHz;
    this.useMa = useMa;
  }

  setLevel(level: number): void {
    this.level = level;
    if (this.running) audioEngine.setTanpuraVolume(level, 0.15);
  }

  getLevel(): number {
    return this.level;
  }

  stop(): void {
    if (!this.running) return;
    this.running = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    audioEngine.setTanpuraVolume(0, 0.5);
  }
}

export const tanpuraEngine = new TanpuraEngine();
