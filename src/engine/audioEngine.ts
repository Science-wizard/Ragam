/**
 * AudioEngine — singleton Web Audio graph for Ragam.
 *
 * Graph:  harmoniumGain ─┐
 *         tanpuraGain  ─┴─> masterGain ─> compressor ─> analyser ─> destination
 *
 * The context is created and resumed only after an explicit user gesture
 * (README §13: no autoplay). Everything musical (harmonium reeds,
 * tanpura plucks) is synthesised here — no sample files, no services.
 */
class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private harmoniumBus: GainNode | null = null;
  private tanpuraBus: GainNode | null = null;

  private harmoniumVolume = 0.85;
  private tanpuraVolume = 0.6;

  /** Create/resume the context. Must be called from a user gesture. */
  ensure(): AudioContext {
    if (!this.ctx) {
      const AC: typeof AudioContext =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();

      this.master = this.ctx.createGain();
      this.master.gain.value = 1;

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -18;
      this.compressor.knee.value = 24;
      this.compressor.ratio.value = 6;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.24;

      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 2048;
      this.analyserNode.smoothingTimeConstant = 0.82;

      this.harmoniumBus = this.ctx.createGain();
      this.harmoniumBus.gain.value = this.harmoniumVolume;
      this.tanpuraBus = this.ctx.createGain();
      this.tanpuraBus.gain.value = 0; // ramped up by the tanpura engine

      this.harmoniumBus.connect(this.master);
      this.tanpuraBus.connect(this.master);
      this.master.connect(this.compressor);
      this.compressor.connect(this.analyserNode);
      this.analyserNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  get context(): AudioContext | null {
    return this.ctx;
  }

  get harmoniumOutput(): GainNode | null {
    return this.harmoniumBus;
  }

  get tanpuraOutput(): GainNode | null {
    return this.tanpuraBus;
  }

  getAnalyser(): AnalyserNode | null {
    return this.analyserNode;
  }

  now(): number {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  setHarmoniumVolume(v: number): void {
    this.harmoniumVolume = v;
    if (this.ctx && this.harmoniumBus) {
      this.harmoniumBus.gain.setTargetAtTime(v, this.ctx.currentTime, 0.03);
    }
  }

  getHarmoniumVolume(): number {
    return this.harmoniumVolume;
  }

  /** Tanpura level, ramped smoothly (used by start/stop fades too). */
  setTanpuraVolume(v: number, rampSeconds = 0.05): void {
    this.tanpuraVolume = v;
    if (this.ctx && this.tanpuraBus) {
      this.tanpuraBus.gain.setTargetAtTime(
        v,
        this.ctx.currentTime,
        Math.max(0.01, rampSeconds / 3),
      );
    }
  }

  getTanpuraVolume(): number {
    return this.tanpuraVolume;
  }
}

export const audioEngine = new AudioEngine();
