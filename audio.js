/* ============================================================
   audio.js - Sonidos suaves de Carrera Lectora (Web Audio API)
   Sin archivos MP3 externos, funciona 100% offline.
   ============================================================ */

(function () {
  let audioCtx = null;

  function getContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  window.RaceAudio = {
    enabled: true,

    playStart() {
      if (!this.enabled) return;
      playTone(523.25, 0.12, 'triangle', 0.14, 0);     // C5
      playTone(659.25, 0.16, 'triangle', 0.15, 0.11);  // E5
    },

    playPause() {
      if (!this.enabled) return;
      playTone(392.0, 0.12, 'sine', 0.11, 0);          // G4
      playTone(329.63, 0.14, 'sine', 0.10, 0.08);      // E4
    },

    playReset() {
      if (!this.enabled) return;
      playTone(300, 0.1, 'sine', 0.08, 0);
    },

    playFinish() {
      if (!this.enabled) return;
      playTone(523.25, 0.14, 'triangle', 0.14, 0);     // C5
      playTone(659.25, 0.14, 'triangle', 0.14, 0.1);   // E5
      playTone(783.99, 0.25, 'triangle', 0.16, 0.2);   // G5
    },

    playRecord() {
      if (!this.enabled) return;
      playTone(523.25, 0.12, 'triangle', 0.14, 0);     // C5
      playTone(659.25, 0.12, 'triangle', 0.14, 0.09);  // E5
      playTone(783.99, 0.12, 'triangle', 0.15, 0.18);  // G5
      playTone(1046.5, 0.35, 'triangle', 0.17, 0.28);  // C6
    },

    playCycleComplete() {
      if (!this.enabled) return;
      const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
      const times = [0, 0.11, 0.22, 0.34, 0.45];
      notes.forEach((n, i) => {
        playTone(n, i === notes.length - 1 ? 0.5 : 0.14, 'triangle', 0.16, times[i]);
      });
    },

    playClick() {
      if (!this.enabled) return;
      playTone(600, 0.05, 'sine', 0.05, 0);
    }
  };
})();
