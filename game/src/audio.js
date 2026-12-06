let audioContext = null;

function context() {
  if (!audioContext) audioContext = new AudioContext();
  return audioContext;
}

export function playTone(frequency, duration = 0.08, type = 'sine', gainValue = 0.05) {
  try {
    const ctx = context();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Audio is decoration; the game remains playable without it.
  }
}

export function playClick() { playTone(520, 0.05, 'triangle', 0.035); }
export function playChime() { playTone(880, 0.16, 'sine', 0.05); playTone(1320, 0.12, 'sine', 0.03); }
export function playWater() { playTone(220, 0.18, 'sine', 0.025); playTone(330, 0.14, 'triangle', 0.02); }
export function playBell() { playTone(660, 0.5, 'sine', 0.06); playTone(990, 0.35, 'sine', 0.035); }
