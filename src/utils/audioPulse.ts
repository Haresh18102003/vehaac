// Synthesized Web Audio API heartbeat ("lub-dub") generator

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playHeartbeatSound(volume: number = 0.3) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // First sound: "LUB" (low pitch, slightly longer, softer impact)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(65, now);
    osc1.frequency.exponentialRampToValueAtTime(35, now + 0.12);

    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(volume * 0.8, now + 0.02);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    osc1.start(now);
    osc1.stop(now + 0.15);

    // Second sound: "DUB" (sharper, slightly higher pitch, shorter gap: ~150ms later)
    const dubTime = now + 0.16;
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(90, dubTime);
    osc2.frequency.exponentialRampToValueAtTime(45, dubTime + 0.10);

    gain2.gain.setValueAtTime(0, dubTime);
    gain2.gain.linearRampToValueAtTime(volume * 0.65, dubTime + 0.015);
    gain2.gain.exponentialRampToValueAtTime(0.001, dubTime + 0.12);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc2.start(dubTime);
    osc2.stop(dubTime + 0.13);
  } catch {
    // Ignore audio autoplay restrictions gracefully
  }
}
