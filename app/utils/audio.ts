const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  return AudioCtx ? new AudioCtx() : null;
};

// 1. Arcade Blip Sound for Menu Clicks
export const playMenuClickSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);

    // High pitched, fast arcade snippet (Laser/Blip feel)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 note
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1); // Slide up to A5
    
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12); // Smooth decay

    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch (e) {
    console.warn("Audio playback blocked or unsupported:", e);
  }
};

// 2. Chime/Fanfare Reward Sound for the Final Result Page
export const playResultFanfareSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    // We play a quick 3-chord arpeggio progression for a "Tada!" champion moment
    const playNote = (freq: number, delay: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'triangle'; // Softer, warmer chime tone
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      
      gain.gain.setValueAtTime(0.05, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    };

    // Quick structural chime sequence (C Major triad arpeggio)
    playNote(523.25, 0.0, 0.2);   // C5
    playNote(659.25, 0.08, 0.2);  // E5
    playNote(783.99, 0.16, 0.25); // G5
    playNote(1046.50, 0.24, 0.5); // C6 (High landing note)

  } catch (e) {
    console.warn("Audio playback blocked or unsupported:", e);
  }
};