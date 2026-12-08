import { SongTrack } from '../types';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Dual-mode audio engine:
 * - Plays real <audio> src if a track specifies a reachable audio file
 * - Otherwise synthesizes a gentle, warm music-box / electric-piano lullaby via Web Audio API
 *   so background music always works seamlessly offline or online without cutting off across pages.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private stepIndex = 0;
  private currentTrack: SongTrack | null = null;
  private usingHtmlAudio = false;
  private onEndedCallback: (() => void) | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.18;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setOnTrackEnded(cb: () => void): void {
    this.onEndedCallback = cb;
  }

  public playTrack(track: SongTrack): void {
    const trackChanged = this.currentTrack?.id !== track.id;
    this.currentTrack = track;
    if (trackChanged) {
      this.stepIndex = 0;
      this.stopInternal();
    }

    this.isPlaying = true;

    if (track.src) {
      this.tryHtmlAudio(track);
      return;
    }

    this.startSynthLoop(track);
  }

  private tryHtmlAudio(track: SongTrack): void {
    if (!track.src) {
      this.startSynthLoop(track);
      return;
    }
    this.usingHtmlAudio = true;
    if (!this.htmlAudio) {
      this.htmlAudio = new Audio();
      this.htmlAudio.loop = false;
      this.htmlAudio.volume = 0.55;
      this.htmlAudio.onended = () => {
        if (this.onEndedCallback) this.onEndedCallback();
      };
      this.htmlAudio.onerror = () => {
        this.usingHtmlAudio = false;
        if (this.isPlaying && this.currentTrack) {
          this.startSynthLoop(this.currentTrack);
        }
      };
    }
    if (this.htmlAudio.src !== track.src) {
      this.htmlAudio.src = track.src;
    }
    this.htmlAudio.play().catch(() => {
      this.usingHtmlAudio = false;
      if (this.isPlaying && this.currentTrack) {
        this.startSynthLoop(this.currentTrack);
      }
    });
  }

  private startSynthLoop(track: SongTrack): void {
    this.usingHtmlAudio = false;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }

    const stepMs = Math.round((60 / track.bpm) * 1000 * 0.75);
    // Play immediate note softly
    this.triggerSoftNote(track.notes[this.stepIndex % track.notes.length], this.stepIndex);
    this.stepIndex += 1;

    this.timerId = window.setInterval(() => {
      if (!this.isPlaying || !this.currentTrack) return;
      const notes = this.currentTrack.notes;
      const note = notes[this.stepIndex % notes.length];
      this.triggerSoftNote(note, this.stepIndex);
      this.stepIndex += 1;
    }, stepMs);
  }

  private triggerSoftNote(midi: number, step: number): void {
    if (!this.ctx || !this.masterGain || midi <= 0) return;
    const now = this.ctx.currentTime;

    // Warm music-box / Rhodes bell tone
    const osc = this.ctx.createOscillator();
    const harm = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    osc.type = 'sine';
    harm.type = 'triangle';

    const freq = midiToFreq(midi);
    osc.frequency.setValueAtTime(freq, now);
    harm.frequency.setValueAtTime(freq * 2, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.32, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.45);

    harmGain.gain.setValueAtTime(0.0001, now);
    harmGain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    osc.connect(noteGain);
    harm.connect(harmGain);
    harmGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harm.start(now);
    osc.stop(now + 1.5);
    harm.stop(now + 0.7);

    // Every 4th beat add a gentle warm bass note an octave lower
    if (step % 4 === 0) {
      const bass = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(midiToFreq(midi - 24), now);
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.18, now + 0.08);
      bassGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);
      bass.connect(bassGain);
      bassGain.connect(this.masterGain);
      bass.start(now);
      bass.stop(now + 2.3);
    }
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopInternal();
  }

  private stopInternal(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.htmlAudio && this.usingHtmlAudio) {
      this.htmlAudio.pause();
    }
  }
}

export const audioEngine = new AmbientAudioEngine();
