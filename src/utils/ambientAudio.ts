/**
 * Mesin melodi ambient hangat berbasis Web Audio API.
 * Hanya aktif jika file audio eksternal (mis. /audio/backsound.mp3) belum tersedia,
 * dan HANYA diputar ketika tombol musik ditekan oleh pengguna.
 */

interface ChordStep {
  notes: number[];
  durationSec: number;
}

// Progresi akor hangat (Cmaj9 -> Am9 -> Fmaj7 -> G6) dalam frekuensi Hz
const WARM_PROGRESSION: ChordStep[] = [
  { notes: [261.63, 329.63, 392.0, 493.88, 587.33], durationSec: 4.0 },
  { notes: [220.0, 261.63, 329.63, 392.0, 493.88], durationSec: 4.0 },
  { notes: [174.61, 261.63, 329.63, 440.0, 523.25], durationSec: 4.0 },
  { notes: [196.0, 293.66, 329.63, 392.0, 493.88], durationSec: 4.0 },
];

export class GentleAmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;

  public start(): void {
    if (this.playing) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.14, this.ctx.currentTime + 1.2);
    this.masterGain.connect(this.ctx.destination);

    this.playing = true;
    this.scheduleNextStep();
  }

  private scheduleNextStep(): void {
    if (!this.playing || !this.ctx || !this.masterGain) return;

    const step = WARM_PROGRESSION[this.stepIndex % WARM_PROGRESSION.length];
    this.stepIndex += 1;

    const now = this.ctx.currentTime;
    // Arpeggio lembut seperti petikan piano / music box hangat
    step.notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const startAt = now + idx * 0.42;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, startAt);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1150, startAt);

      noteGain.gain.setValueAtTime(0.0001, startAt);
      noteGain.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.14, startAt + 0.18);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + step.durationSec - 0.15);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(startAt);
      osc.stop(startAt + step.durationSec);
    });

    this.timerId = window.setTimeout(() => {
      this.scheduleNextStep();
    }, step.durationSec * 1000);
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      } catch {
        // Ignore ramp edge cases
      }
    }
  }

  public destroy(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
  }
}
