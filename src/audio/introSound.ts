export type IntroAudioStartResult = 'playing' | 'blocked' | 'unsupported';

export interface IntroSoundController {
  start: (getElapsedSec: () => number) => Promise<IntroAudioStartResult>;
  unlockFromGesture: (getElapsedSec: () => number) => Promise<boolean>;
  triggerDecodeTick: (charIndex: number, isSettled: boolean) => void;
  setMuted: (muted: boolean, currentElapsedSec: number) => Promise<boolean>;
  setTabVisible: (visible: boolean) => void;
  hasStartedPlayback: () => boolean;
  isAudioRunning: () => boolean;
  getSignalLevel: () => number;
  stopAndCleanup: (immediate?: boolean) => void;
}

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window &
    typeof globalThis & { webkitAudioContext?: typeof AudioContext };
  return win.AudioContext || win.webkitAudioContext || null;
}

function createNoiseBuffer(ctx: AudioContext, durationSec = 1.6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // Normalized warm pink-tinted noise so filtered whooshes are clearly audible without harshness
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    const sample = (b0 + b1 + b2 + white * 0.1848) * 0.36;
    data[i] = sample > 0.95 ? 0.95 : sample < -0.95 ? -0.95 : sample;
  }
  return buffer;
}

function playSilentUnlockBuffer(ctx: AudioContext): void {
  try {
    const silentBuffer = ctx.createBuffer(1, 1, Math.max(22050, ctx.sampleRate || 44100));
    const src = ctx.createBufferSource();
    src.buffer = silentBuffer;
    src.connect(ctx.destination);
    src.start(0);
    src.stop(ctx.currentTime + 0.001);
  } catch {
    // Ignore unlock buffer errors
  }
}

export function createIntroSoundController(): IntroSoundController {
  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let muteGain: GainNode | null = null;
  let safetyFilter: BiquadFilterNode | null = null;
  let analyser: AnalyserNode | null = null;
  let analyserData: Float32Array<ArrayBuffer> | null = null;
  let noiseBuffer: AudioBuffer | null = null;

  let isDisposed = false;
  let isMuted = false;
  let hasScheduledTimeline = false;
  let hasEverPlayed = false;
  let timelineStartAudioTime = 0;
  let lastTickAudioTime = 0;

  const activeSources: Array<AudioScheduledSourceNode> = [];
  const activeNodes: Array<AudioNode> = [];

  const trackSource = <T extends AudioScheduledSourceNode>(src: T): T => {
    activeSources.push(src);
    return src;
  };

  const trackNode = <T extends AudioNode>(node: T): T => {
    activeNodes.push(node);
    return node;
  };

  const ensureGraph = (): boolean => {
    if (isDisposed) return false;
    if (ctx && masterGain && muteGain && safetyFilter) return true;

    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) return false;

    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      muteGain = ctx.createGain();
      safetyFilter = ctx.createBiquadFilter();

      safetyFilter.type = 'lowpass';
      safetyFilter.frequency.setValueAtTime(12000, ctx.currentTime);
      safetyFilter.Q.setValueAtTime(0.7, ctx.currentTime);

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, ctx.currentTime);
      compressor.knee.setValueAtTime(16, ctx.currentTime);
      compressor.ratio.setValueAtTime(3, ctx.currentTime);
      compressor.attack.setValueAtTime(0.006, ctx.currentTime);
      compressor.release.setValueAtTime(0.16, ctx.currentTime);

      masterGain.gain.setValueAtTime(0.85, ctx.currentTime);
      muteGain.gain.setValueAtTime(isMuted ? 0 : 1, ctx.currentTime);

      masterGain.connect(safetyFilter);
      safetyFilter.connect(compressor);
      compressor.connect(muteGain);

      try {
        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyserData = new Float32Array(new ArrayBuffer(analyser.fftSize * 4));
        muteGain.connect(analyser);
        analyser.connect(ctx.destination);
        trackNode(analyser);
      } catch {
        analyser = null;
        analyserData = null;
        muteGain.connect(ctx.destination);
      }

      trackNode(masterGain);
      trackNode(safetyFilter);
      trackNode(compressor);
      trackNode(muteGain);

      noiseBuffer = createNoiseBuffer(ctx, 1.6);
      return true;
    } catch {
      ctx = null;
      masterGain = null;
      muteGain = null;
      safetyFilter = null;
      analyser = null;
      analyserData = null;
      return false;
    }
  };

  const scheduleTimeline = (offsetSec: number) => {
    if (!ctx || !masterGain || !noiseBuffer || hasScheduledTimeline || isDisposed) return;
    hasScheduledTimeline = true;
    hasEverPlayed = true;

    const safeOffset = Math.max(0, Math.min(3.1, offsetSec));
    const now = ctx.currentTime;
    const t0 = now - safeOffset;
    timelineStartAudioTime = t0;

    const playWindow = (cueStart: number, cueEnd: number) =>
      cueEnd > safeOffset + 0.02
        ? {
            start: Math.max(now, t0 + Math.max(cueStart, safeOffset)),
            end: Math.max(now + 0.04, t0 + cueEnd),
          }
        : null;

    // Master timeline fade-out (2.80s -> 3.20s) into hero arrival
    masterGain.gain.cancelScheduledValues(now);
    if (safeOffset >= 2.8) {
      const startGain = Math.max(0.05, 0.85 * (1 - (safeOffset - 2.8) / 0.4));
      masterGain.gain.setValueAtTime(startGain, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, Math.max(now + 0.08, t0 + 3.2));
    } else {
      masterGain.gain.setValueAtTime(0.85, now);
      masterGain.gain.setValueAtTime(0.85, t0 + 2.8);
      masterGain.gain.linearRampToValueAtTime(0.0001, t0 + 3.2);
    }

    // 1. 0.00s - 2.95s: Warm cinematic ambient synth + soft startup pulse (0.00 - 0.30s fade-in)
    const droneWin = playWindow(0, 2.95);
    if (droneWin) {
      const droneFilter = trackNode(ctx.createBiquadFilter());
      droneFilter.type = 'lowpass';
      droneFilter.frequency.setValueAtTime(360, droneWin.start);
      droneFilter.frequency.linearRampToValueAtTime(
        820,
        Math.max(droneWin.start + 0.05, t0 + 1.45)
      );
      droneFilter.frequency.linearRampToValueAtTime(280, droneWin.end);

      const droneEnv = trackNode(ctx.createGain());
      droneEnv.gain.setValueAtTime(0.0001, droneWin.start);
      const fadeInEnd =
        safeOffset < 0.3 ? Math.max(droneWin.start + 0.08, t0 + 0.3) : droneWin.start + 0.08;
      droneEnv.gain.linearRampToValueAtTime(0.24, fadeInEnd);
      droneEnv.gain.setValueAtTime(0.22, Math.max(fadeInEnd + 0.02, t0 + 2.45));
      droneEnv.gain.linearRampToValueAtTime(0.0001, droneWin.end);

      // Positive-only soft electronic pulse modulation (0.76 .. 1.00) so it never clips or clicks
      const pulseGain = trackNode(ctx.createGain());
      pulseGain.gain.setValueAtTime(0.88, droneWin.start);
      const lfoOsc = trackSource(ctx.createOscillator());
      const lfoDepth = trackNode(ctx.createGain());
      lfoOsc.type = 'sine';
      lfoOsc.frequency.setValueAtTime(3.2, droneWin.start);
      lfoDepth.gain.setValueAtTime(0.12, droneWin.start);
      lfoOsc.connect(lfoDepth);
      lfoDepth.connect(pulseGain.gain);

      // Sub + audible warm mid-bass + open fifth harmonic for clear laptop & mobile playback
      const subOsc = trackSource(ctx.createOscillator());
      const subGain = trackNode(ctx.createGain());
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(55, droneWin.start); // A1
      subGain.gain.setValueAtTime(0.42, droneWin.start);
      subOsc.connect(subGain);
      subGain.connect(droneFilter);

      const bodyOsc = trackSource(ctx.createOscillator());
      const bodyGain = trackNode(ctx.createGain());
      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(110, droneWin.start); // A2
      bodyGain.gain.setValueAtTime(0.58, droneWin.start);
      bodyOsc.connect(bodyGain);
      bodyGain.connect(droneFilter);

      const fifthOsc = trackSource(ctx.createOscillator());
      const fifthGain = trackNode(ctx.createGain());
      fifthOsc.type = 'sine';
      fifthOsc.frequency.setValueAtTime(165, droneWin.start); // E3
      fifthGain.gain.setValueAtTime(0.32, droneWin.start);
      fifthOsc.connect(fifthGain);
      fifthGain.connect(droneFilter);

      const octaveOsc = trackSource(ctx.createOscillator());
      const octaveGain = trackNode(ctx.createGain());
      octaveOsc.type = 'sine';
      octaveOsc.frequency.setValueAtTime(220, droneWin.start); // A3
      octaveGain.gain.setValueAtTime(0.18, droneWin.start);
      octaveOsc.connect(octaveGain);
      octaveGain.connect(droneFilter);

      droneFilter.connect(droneEnv);
      droneEnv.connect(pulseGain);
      pulseGain.connect(masterGain);

      subOsc.start(droneWin.start);
      bodyOsc.start(droneWin.start);
      fifthOsc.start(droneWin.start);
      octaveOsc.start(droneWin.start);
      lfoOsc.start(droneWin.start);

      subOsc.stop(droneWin.end + 0.02);
      bodyOsc.stop(droneWin.end + 0.02);
      fifthOsc.stop(droneWin.end + 0.02);
      octaveOsc.stop(droneWin.end + 0.02);
      lfoOsc.stop(droneWin.end + 0.02);
    }

    // 2. 0.30s - 1.50s: Soft airy whoosh + subtle futuristic shimmer while particles spiral inward
    const spiralWin = playWindow(0.28, 1.54);
    if (spiralWin) {
      const noiseSrc = trackSource(ctx.createBufferSource());
      noiseSrc.buffer = noiseBuffer;
      noiseSrc.loop = true;

      const bp = trackNode(ctx.createBiquadFilter());
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.8, spiralWin.start);
      bp.frequency.setValueAtTime(380, spiralWin.start);
      bp.frequency.exponentialRampToValueAtTime(
        1800,
        Math.max(spiralWin.start + 0.05, t0 + 1.0)
      );
      bp.frequency.exponentialRampToValueAtTime(680, spiralWin.end);

      const whooshGain = trackNode(ctx.createGain());
      whooshGain.gain.setValueAtTime(0.0001, spiralWin.start);
      whooshGain.gain.linearRampToValueAtTime(
        0.26,
        Math.max(spiralWin.start + 0.05, t0 + 0.96)
      );
      whooshGain.gain.linearRampToValueAtTime(0.0001, spiralWin.end);

      noiseSrc.connect(bp);
      bp.connect(whooshGain);
      whooshGain.connect(masterGain);

      noiseSrc.start(spiralWin.start);
      noiseSrc.stop(spiralWin.end + 0.02);

      // Subtle high-frequency electronic air texture
      const shimmerOsc = trackSource(ctx.createOscillator());
      const shimmerGain = trackNode(ctx.createGain());
      shimmerOsc.type = 'sine';
      shimmerOsc.frequency.setValueAtTime(1320, spiralWin.start);
      shimmerOsc.frequency.exponentialRampToValueAtTime(880, spiralWin.end);

      shimmerGain.gain.setValueAtTime(0.0001, spiralWin.start);
      shimmerGain.gain.linearRampToValueAtTime(
        0.045,
        Math.max(spiralWin.start + 0.05, t0 + 0.85)
      );
      shimmerGain.gain.linearRampToValueAtTime(0.0001, spiralWin.end);

      shimmerOsc.connect(shimmerGain);
      shimmerGain.connect(masterGain);
      shimmerOsc.start(spiralWin.start);
      shimmerOsc.stop(spiralWin.end + 0.02);
    }

    // 3. ~1.50s: Deep subtle bass settle impact when PJ locks into shape
    const settleWin = playWindow(1.48, 2.15);
    if (settleWin) {
      const impactOsc = trackSource(ctx.createOscillator());
      const impactGain = trackNode(ctx.createGain());
      impactOsc.type = 'sine';
      impactOsc.frequency.setValueAtTime(112, settleWin.start);
      impactOsc.frequency.exponentialRampToValueAtTime(
        42,
        Math.min(settleWin.end, settleWin.start + 0.36)
      );

      impactGain.gain.setValueAtTime(0.0001, settleWin.start);
      impactGain.gain.linearRampToValueAtTime(0.45, settleWin.start + 0.014);
      impactGain.gain.exponentialRampToValueAtTime(0.0001, settleWin.end);

      impactOsc.connect(impactGain);
      impactGain.connect(masterGain);
      impactOsc.start(settleWin.start);
      impactOsc.stop(settleWin.end + 0.02);

      // Audible warm mid-bass punch for mobile & laptop speakers
      const thumpOsc = trackSource(ctx.createOscillator());
      const thumpFilter = trackNode(ctx.createBiquadFilter());
      const thumpGain = trackNode(ctx.createGain());
      thumpOsc.type = 'triangle';
      thumpOsc.frequency.setValueAtTime(220, settleWin.start);
      thumpOsc.frequency.exponentialRampToValueAtTime(85, settleWin.start + 0.11);
      thumpFilter.type = 'lowpass';
      thumpFilter.frequency.setValueAtTime(650, settleWin.start);

      thumpGain.gain.setValueAtTime(0.0001, settleWin.start);
      thumpGain.gain.linearRampToValueAtTime(0.24, settleWin.start + 0.008);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, settleWin.start + 0.18);

      thumpOsc.connect(thumpFilter);
      thumpFilter.connect(thumpGain);
      thumpGain.connect(masterGain);
      thumpOsc.start(settleWin.start);
      thumpOsc.stop(settleWin.start + 0.2);
    }

    // 4. 2.25s - 3.20s: Smooth rising burst whoosh + soft futuristic iris reveal bloom
    const burstWin = playWindow(2.25, 3.2);
    if (burstWin) {
      const burstNoise = trackSource(ctx.createBufferSource());
      burstNoise.buffer = noiseBuffer;
      burstNoise.loop = true;

      const burstFilter = trackNode(ctx.createBiquadFilter());
      burstFilter.type = 'bandpass';
      burstFilter.Q.setValueAtTime(1.5, burstWin.start);
      burstFilter.frequency.setValueAtTime(280, burstWin.start);
      burstFilter.frequency.exponentialRampToValueAtTime(
        2600,
        Math.max(burstWin.start + 0.05, t0 + 2.82)
      );
      burstFilter.frequency.exponentialRampToValueAtTime(1000, burstWin.end);

      const burstGain = trackNode(ctx.createGain());
      burstGain.gain.setValueAtTime(0.0001, burstWin.start);
      burstGain.gain.linearRampToValueAtTime(
        0.34,
        Math.max(burstWin.start + 0.05, t0 + 2.7)
      );
      burstGain.gain.linearRampToValueAtTime(0.0001, burstWin.end);

      burstNoise.connect(burstFilter);
      burstFilter.connect(burstGain);
      burstGain.connect(masterGain);

      burstNoise.start(burstWin.start);
      burstNoise.stop(burstWin.end + 0.02);

      // Soft harmonic riser leading into hero reveal
      const riserOsc = trackSource(ctx.createOscillator());
      const riserGain = trackNode(ctx.createGain());
      riserOsc.type = 'sine';
      riserOsc.frequency.setValueAtTime(220, burstWin.start);
      riserOsc.frequency.exponentialRampToValueAtTime(
        440,
        Math.max(burstWin.start + 0.05, t0 + 2.82)
      );

      riserGain.gain.setValueAtTime(0.0001, burstWin.start);
      riserGain.gain.linearRampToValueAtTime(
        0.085,
        Math.max(burstWin.start + 0.05, t0 + 2.72)
      );
      riserGain.gain.linearRampToValueAtTime(0.0001, burstWin.end);

      riserOsc.connect(riserGain);
      riserGain.connect(masterGain);
      riserOsc.start(burstWin.start);
      riserOsc.stop(burstWin.end + 0.02);
    }

    // Soft futuristic reveal bloom right as the iris opens (2.52s - 3.20s)
    const revealWin = playWindow(2.52, 3.2);
    if (revealWin) {
      const padFilter = trackNode(ctx.createBiquadFilter());
      padFilter.type = 'lowpass';
      padFilter.frequency.setValueAtTime(1600, revealWin.start);

      const padGain = trackNode(ctx.createGain());
      padGain.gain.setValueAtTime(0.0001, revealWin.start);
      padGain.gain.linearRampToValueAtTime(
        0.2,
        Math.max(revealWin.start + 0.05, t0 + 2.78)
      );
      padGain.gain.linearRampToValueAtTime(0.0001, revealWin.end);

      const chordFreqs = [110, 165, 220, 330, 440]; // Rich clean open fifth & octave
      chordFreqs.forEach((freq) => {
        if (!ctx) return;
        const osc = trackSource(ctx.createOscillator());
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, revealWin.start);
        osc.connect(padFilter);
        osc.start(revealWin.start);
        osc.stop(revealWin.end + 0.02);
      });

      padFilter.connect(padGain);
      padGain.connect(masterGain);

      // Gentle sub bloom on reveal
      const subReveal = trackSource(ctx.createOscillator());
      const subRevealGain = trackNode(ctx.createGain());
      subReveal.type = 'sine';
      subReveal.frequency.setValueAtTime(95, revealWin.start);
      subReveal.frequency.exponentialRampToValueAtTime(
        48,
        Math.min(revealWin.end, revealWin.start + 0.42)
      );

      subRevealGain.gain.setValueAtTime(0.0001, revealWin.start);
      subRevealGain.gain.linearRampToValueAtTime(0.24, revealWin.start + 0.02);
      subRevealGain.gain.exponentialRampToValueAtTime(0.0001, revealWin.end);

      subReveal.connect(subRevealGain);
      subRevealGain.connect(masterGain);
      subReveal.start(revealWin.start);
      subReveal.stop(revealWin.end + 0.02);
    }
  };

  const start = async (
    getElapsedSec: () => number
  ): Promise<IntroAudioStartResult> => {
    if (isDisposed || !ensureGraph() || !ctx) return 'unsupported';

    try {
      if (ctx.state === 'suspended') {
        // Do not hang forever if browser blocks autoplay until user interaction
        await Promise.race([
          ctx.resume().catch(() => undefined),
          new Promise<void>((resolve) => window.setTimeout(resolve, 120)),
        ]);
      }
      if (isDisposed || !ctx) return 'unsupported';
      if (ctx.state === 'running') {
        scheduleTimeline(getElapsedSec());
        return 'playing';
      }
      return 'blocked';
    } catch {
      return 'blocked';
    }
  };

  const unlockFromGesture = async (
    getElapsedSec: () => number
  ): Promise<boolean> => {
    if (isDisposed || !ensureGraph() || !ctx || !muteGain) return false;

    isMuted = false;
    try {
      // Synchronous iOS Safari & Android Chrome audio unlock inside user gesture call stack
      playSilentUnlockBuffer(ctx);
      const resumePromise =
        ctx.state !== 'running' ? ctx.resume() : Promise.resolve();

      const now = ctx.currentTime;
      muteGain.gain.cancelScheduledValues(now);
      muteGain.gain.setValueAtTime(muteGain.gain.value, now);
      muteGain.gain.linearRampToValueAtTime(1, now + 0.02);

      await resumePromise;
      if (isDisposed || !ctx) return false;

      const currentElapsedSec = getElapsedSec();
      if (currentElapsedSec >= 3.12) return false;

      if (ctx.state === 'running') {
        scheduleTimeline(currentElapsedSec);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const triggerDecodeTick = (charIndex: number, isSettled: boolean) => {
    if (isDisposed || isMuted || !ctx || !masterGain || ctx.state !== 'running')
      return;

    const now = ctx.currentTime;
    if (now - lastTickAudioTime < 0.045) return;
    lastTickAudioTime = now;

    if (hasScheduledTimeline && now - timelineStartAudioTime > 3.12) return;

    try {
      const osc = trackSource(ctx.createOscillator());
      const gain = trackNode(ctx.createGain());

      const baseFreq = isSettled ? 2250 : 1650;
      const pitchOffset = (charIndex % 5) * 140;
      osc.type = isSettled ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq + pitchOffset, now);

      const peak = isSettled ? 0.12 : 0.075;
      const dur = isSettled ? 0.032 : 0.022;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.006);
    } catch {
      // Ignore transient Web Audio scheduling errors
    }
  };

  const setMuted = async (
    muted: boolean,
    currentElapsedSec: number
  ): Promise<boolean> => {
    isMuted = muted;
    if (isDisposed) return false;
    if (!ensureGraph() || !ctx || !muteGain) return false;

    try {
      if (!muted) {
        playSilentUnlockBuffer(ctx);
        if (ctx.state !== 'running') {
          await ctx.resume();
        }
      }
      if (isDisposed || !ctx || !muteGain) return false;

      const now = ctx.currentTime;
      muteGain.gain.cancelScheduledValues(now);
      muteGain.gain.setValueAtTime(muteGain.gain.value, now);
      muteGain.gain.linearRampToValueAtTime(muted ? 0 : 1, now + 0.025);

      if (!muted && ctx.state === 'running' && !hasScheduledTimeline) {
        scheduleTimeline(currentElapsedSec);
      }
      return !muted && ctx.state === 'running';
    } catch {
      return false;
    }
  };

  const setTabVisible = (visible: boolean) => {
    if (isDisposed || !ctx) return;
    try {
      const state = ctx.state as string;
      if (!visible && state === 'running') {
        ctx.suspend().catch(() => {});
      } else if (visible && !isMuted && (state === 'suspended' || state === 'interrupted')) {
        ctx.resume().catch(() => {});
      }
    } catch {
      // Ignore visibility suspend/resume errors
    }
  };

  const hasStartedPlayback = (): boolean => hasEverPlayed;

  const isAudioRunning = (): boolean => {
    return !isDisposed && !isMuted && Boolean(ctx && ctx.state === 'running');
  };

  const getSignalLevel = (): number => {
    if (isDisposed || !analyser || !analyserData || !ctx || ctx.state !== 'running') {
      return 0;
    }
    try {
      analyser.getFloatTimeDomainData(analyserData);
      let peak = 0;
      for (let i = 0; i < analyserData.length; i++) {
        const abs = Math.abs(analyserData[i]);
        if (abs > peak) peak = abs;
      }
      return peak;
    } catch {
      return 0;
    }
  };

  const stopAndCleanup = (immediate = false) => {
    if (isDisposed) return;
    isDisposed = true;

    const currentCtx = ctx;
    if (!currentCtx) return;

    const cleanupNow = () => {
      for (const src of activeSources) {
        try {
          src.stop();
        } catch {
          // Already stopped
        }
        try {
          src.disconnect();
        } catch {
          // Already disconnected
        }
      }
      for (const node of activeNodes) {
        try {
          node.disconnect();
        } catch {
          // Already disconnected
        }
      }
      activeSources.length = 0;
      activeNodes.length = 0;

      if (currentCtx.state !== 'closed') {
        currentCtx.close().catch(() => {});
      }
      ctx = null;
      masterGain = null;
      muteGain = null;
      safetyFilter = null;
      analyser = null;
      analyserData = null;
      noiseBuffer = null;
    };

    try {
      if (currentCtx.state === 'running' && muteGain) {
        const now = currentCtx.currentTime;
        const fadeDur = immediate ? 0.025 : 0.06;
        muteGain.gain.cancelScheduledValues(now);
        muteGain.gain.setValueAtTime(muteGain.gain.value, now);
        muteGain.gain.linearRampToValueAtTime(0, now + fadeDur);
        window.setTimeout(cleanupNow, Math.ceil(fadeDur * 1000) + 25);
        return;
      }
    } catch {
      // Fall through to immediate cleanup
    }

    cleanupNow();
  };

  return {
    start,
    unlockFromGesture,
    triggerDecodeTick,
    setMuted,
    setTabVisible,
    hasStartedPlayback,
    isAudioRunning,
    getSignalLevel,
    stopAndCleanup,
  };
}
