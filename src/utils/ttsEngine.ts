import { AudioDocument, DialogueTurn } from '../types/exam';

export interface VoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
}

export interface PlaybackCallbacks {
  onProgress: (ratio: number, currentTurnIndex: number) => void;
  onStart: () => void;
  onEnd: () => void;
  onFallbackActive?: (active: boolean) => void;
}

class FrenchTTSEngine {
  private activeTimer: number | null = null;
  private isPlayingState = false;
  private isPausedState = false;
  private cancelled = false;
  private preferredVoiceURI: string | null = null;
  private elapsedMs = 0;
  private totalDurationMs = 1000;
  private startTimestamp = 0;

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  getFrenchVoices(): VoiceOption[] {
    if (!this.isSupported()) return [];
    const voices = window.speechSynthesis.getVoices();
    const french = voices.filter((v) => v.lang.toLowerCase().startsWith('fr'));

    // Prioritize fr-FR natural voices
    french.sort((a, b) => {
      const score = (v: SpeechSynthesisVoice) => {
        let s = 0;
        const lang = v.lang.toLowerCase();
        const name = v.name.toLowerCase();
        if (lang === 'fr-fr' || lang === 'fr_fr') s += 40;
        else if (lang.startsWith('fr')) s += 20;
        if (name.includes('google') || name.includes('natural') || name.includes('thomas') || name.includes('amélie') || name.includes('amelie') || name.includes('hortense') || name.includes('denise')) {
          s += 15;
        }
        return s;
      };
      return score(b) - score(a);
    });

    return french.map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
    }));
  }

  setPreferredVoice(voiceURI: string | null) {
    this.preferredVoiceURI = voiceURI;
  }

  private resolveNativeVoice(speakerIndex = 0): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const all = window.speechSynthesis.getVoices();
    const french = all.filter((v) => v.lang.toLowerCase().startsWith('fr'));
    if (french.length === 0) return null;

    if (speakerIndex === 0 && this.preferredVoiceURI) {
      const exact = french.find((v) => v.voiceURI === this.preferredVoiceURI);
      if (exact) return exact;
    }

    const sorted = this.getFrenchVoices();
    const targetURI = sorted[speakerIndex % sorted.length]?.voiceURI;
    return french.find((v) => v.voiceURI === targetURI) ?? french[0];
  }

  stop() {
    this.cancelled = true;
    this.isPlayingState = false;
    this.isPausedState = false;
    if (this.activeTimer !== null) {
      window.clearInterval(this.activeTimer);
      this.activeTimer = null;
    }
    if (this.isSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel quirk
      }
    }
  }

  pause() {
    if (!this.isPlayingState || this.isPausedState) return;
    this.isPausedState = true;
    this.elapsedMs += Date.now() - this.startTimestamp;
    if (this.isSupported()) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // Ignore
      }
    }
  }

  resume() {
    if (!this.isPlayingState || !this.isPausedState) return;
    this.isPausedState = false;
    this.startTimestamp = Date.now();
    if (this.isSupported()) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // Ignore
      }
    }
  }

  speakSample(rate = 1.0, onDone?: () => void) {
    this.stop();
    const sampleDoc: AudioDocument = {
      id: 'tts-sample',
      title: 'Test vocal',
      context: 'Vérification audio',
      script:
        "Bonjour. Ceci est un test de la voix française pour votre préparation sur Bright Prepare. L'audio fonctionne correctement.",
      maxPlaysExam: 99,
      estimatedDurationSec: 7,
    };
    this.playDocument(sampleDoc, rate, {
      onStart: () => {},
      onProgress: () => {},
      onEnd: () => onDone?.(),
    });
  }

  playDocument(doc: AudioDocument, rate = 1.0, callbacks: PlaybackCallbacks) {
    this.stop();
    this.cancelled = false;
    this.isPlayingState = true;
    this.isPausedState = false;
    this.elapsedMs = 0;

    const turns: DialogueTurn[] =
      doc.turns && doc.turns.length > 0
        ? doc.turns
        : [{ speaker: 'A', text: doc.script }];

    const wordCount = turns.reduce(
      (acc, t) => acc + t.text.trim().split(/\s+/).length,
      0
    );
    const estSec = Math.max(
      doc.estimatedDurationSec || 6,
      Math.round((wordCount / 2.4) / Math.max(rate, 0.6))
    );
    this.totalDurationMs = estSec * 1000;
    this.startTimestamp = Date.now();

    const frenchVoices = this.getFrenchVoices();
    const canUseNativeTTS = this.isSupported() && frenchVoices.length > 0;

    callbacks.onFallbackActive?.(!canUseNativeTTS);
    callbacks.onStart();

    if (!canUseNativeTTS) {
      // Graceful timed cadence playback when OS lacks installed French speech voices
      let currentTurn = 0;
      const turnWeights = turns.map((t) => Math.max(1, t.text.length));
      const totalChars = turnWeights.reduce((a, b) => a + b, 0);

      this.activeTimer = window.setInterval(() => {
        if (this.cancelled) return;
        if (this.isPausedState) return;
        const currentElapsed = this.elapsedMs + (Date.now() - this.startTimestamp);
        const ratio = Math.min(1, currentElapsed / this.totalDurationMs);

        let cumulative = 0;
        for (let i = 0; i < turnWeights.length; i++) {
          cumulative += turnWeights[i] / totalChars;
          if (ratio <= cumulative) {
            currentTurn = i;
            break;
          }
        }
        callbacks.onProgress(ratio, currentTurn);

        if (ratio >= 1) {
          this.stop();
          callbacks.onEnd();
        }
      }, 120);
      return;
    }

    // Native multi-speaker Web Speech Synthesis playback
    let turnIndex = 0;
    const progressTimer = window.setInterval(() => {
      if (this.cancelled || !this.isPlayingState || this.isPausedState) return;
      const currentElapsed = this.elapsedMs + (Date.now() - this.startTimestamp);
      const ratio = Math.min(0.97, currentElapsed / this.totalDurationMs);
      callbacks.onProgress(ratio, turnIndex);
    }, 150);
    this.activeTimer = progressTimer;

    const speakNextTurn = () => {
      if (this.cancelled) return;
      if (turnIndex >= turns.length) {
        if (this.activeTimer !== null) {
          window.clearInterval(this.activeTimer);
          this.activeTimer = null;
        }
        this.isPlayingState = false;
        callbacks.onProgress(1, turns.length - 1);
        callbacks.onEnd();
        return;
      }

      const turn = turns[turnIndex];
      const speakerIdx = turn.speaker === 'A' ? 0 : turn.speaker === 'B' ? 1 : 2;
      const utterance = new SpeechSynthesisUtterance(turn.text);
      utterance.lang = 'fr-FR';
      utterance.rate = rate;
      utterance.pitch = speakerIdx === 0 ? 1.0 : speakerIdx === 1 ? 1.09 : 0.92;

      const voice = this.resolveNativeVoice(speakerIdx);
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        if (this.cancelled) return;
        turnIndex += 1;
        if (turnIndex < turns.length) {
          window.setTimeout(() => speakNextTurn(), 340);
        } else {
          speakNextTurn();
        }
      };

      utterance.onerror = () => {
        if (this.cancelled) return;
        turnIndex += 1;
        speakNextTurn();
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        this.stop();
        callbacks.onEnd();
      }
    };

    speakNextTurn();
  }
}

export const ttsEngine = new FrenchTTSEngine();
