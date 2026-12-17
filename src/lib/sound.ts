// Pure Web Audio API crystalline laboratory glass sound synthesizer (no MP3 files needed)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays a delicate crystalline glass "ting" tone when adding or removing a scent element.
 */
export function playGlassTing(action: "add" | "remove" = "add", pitchIndex = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Pentatonic glass harp scale in Hz
  const scale = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];
  const baseFreq =
    action === "add"
      ? scale[pitchIndex % scale.length]
      : scale[pitchIndex % scale.length] * 0.75;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.085, now + 0.008);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
  master.connect(ctx.destination);

  // Fundamental glass sine
  const osc1 = ctx.createOscillator();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(baseFreq, now);
  osc1.connect(master);

  // Shimmering overtone (2.756x is characteristic of struck glass/crystal)
  const osc2 = ctx.createOscillator();
  const overtoneGain = ctx.createGain();
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(baseFreq * 2.756, now);
  overtoneGain.gain.setValueAtTime(0.22, now);
  overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  osc2.connect(overtoneGain);
  overtoneGain.connect(master);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.9);
  osc2.stop(now + 0.4);
}

/**
 * Plays an ascending 3-note crystalline chime when Auto-Balance is pressed.
 */
export function playAutoBalanceChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [880, 1108.73, 1318.51]; // A5 - C#6 - E6
  notes.forEach((freq, idx) => {
    const start = ctx.currentTime + idx * 0.075;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.06, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);
    gain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);
    osc.connect(gain);
    osc.start(start);
    osc.stop(start + 1.0);
  });
}

/**
 * Plays a soft warm harmonic pulse when changing oil concentration.
 */
export function playConcentrationPulse(level: "EDT" | "EDP" | "Extrait") {
  const ctx = getAudioContext();
  if (!ctx) return;

  const freqMap = { EDT: 987.77, EDP: 783.99, Extrait: 587.33 };
  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.065, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
  gain.connect(ctx.destination);

  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freqMap[level], now);
  osc.connect(gain);
  osc.start(now);
  osc.stop(now + 0.7);
}
