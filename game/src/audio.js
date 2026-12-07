export function createAudio() {
  let context = null;
  function tone(frequency, duration, type, volume) {
    try {
      context ??= new AudioContext();
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(volume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      oscillator.connect(gain); gain.connect(context.destination); oscillator.start(now); oscillator.stop(now + duration);
    } catch { /* Audio can be unavailable; the visual response still plays immediately. */ }
  }
  return {
    click() { tone(510, 0.055, "sine", 0.04); },
    sputter() { tone(82, 0.2, "sawtooth", 0.05); },
    strike() { tone(1450, 0.08, "triangle", 0.035); },
    success() { tone(660, 0.13, "sine", 0.04); setTimeout(() => tone(880, 0.25, "sine", 0.04), 90); }
  };
}
