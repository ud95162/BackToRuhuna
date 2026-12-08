/**
 * Music for the launch screen. By default an original piece is synthesised in the
 * browser (no audio file, so nothing to license): a warm, slow theme under the
 * memories, then a bright swell with firework bursts for the celebration.
 * Set `launch.music` in content.ts to play your own file instead.
 *
 * Browsers may block sound until the visitor clicks or presses a key: `allowed`
 * resolves to false then. Call again from that click, with `offset` set to how far
 * the show has got, to join in step.
 */

export type Music = { allowed: Promise<boolean>; setMuted: (muted: boolean) => void; stop: () => void };

type Options = { file?: string; celebrateAt: number; total: number; bursts: number[]; offset?: number };

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export function startLaunchMusic({ file, celebrateAt, total, bursts, offset = 0 }: Options): Music {
  if (file) {
    const audio = new Audio(file);
    audio.currentTime = offset / 1000;
    const allowed = audio.play().then(
      () => true,
      () => false,
    );
    const timer = setTimeout(() => audio.pause(), total - offset);
    return {
      allowed,
      setMuted: (muted) => (audio.muted = muted),
      stop: () => {
        clearTimeout(timer);
        audio.pause();
      },
    };
  }

  const ctx = new AudioContext();
  const master = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  master.connect(limiter).connect(ctx.destination);

  // `start` is when the show began, which is in the past if sound joins late.
  const now = ctx.currentTime;
  const start = now + 0.05 - offset / 1000;
  const missed = (at: number) => at < now;
  const end = start + total / 1000;
  const climax = start + celebrateAt / 1000;
  master.gain.setValueAtTime(0.7, now);
  master.gain.setValueAtTime(0.7, Math.max(now, end - 2.5));
  master.gain.linearRampToValueAtTime(0, end);

  // A synthetic hall: decaying noise used as a reverb.
  const hall = ctx.createConvolver();
  const impulse = ctx.createBuffer(2, ctx.sampleRate * 2.8, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  hall.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  hall.connect(wet).connect(master);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  /** One note: attack, then fade away by the end of `length`. */
  const tone = (midi: number, at: number, length: number, volume: number, type: OscillatorType, attack: number, cutoff = 6000, detune = 0) => {
    if (missed(at)) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = hz(midi);
    osc.detune.value = detune;
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(filter).connect(gain);
    gain.connect(master);
    gain.connect(hall);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const piano = (midi: number, at: number, volume = 0.13) => {
    tone(midi, at, 2.2, volume, "triangle", 0.008, 3200);
    tone(midi + 12, at, 1.1, volume * 0.25, "sine", 0.008);
  };
  const pad = (chord: number[], at: number, length: number, volume: number, cutoff: number) => {
    for (const midi of chord) {
      tone(midi, at, length, volume, "sawtooth", length * 0.35, cutoff, -7);
      tone(midi, at, length, volume, "sawtooth", length * 0.35, cutoff, 7);
    }
  };
  const hiss = (at: number, length: number, volume: number, type: BiquadFilterType, from: number, to: number, attack: number) => {
    if (missed(at)) return;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = noise;
    source.loop = true;
    filter.type = type;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + length);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(gain);
    gain.connect(master);
    gain.connect(hall);
    source.start(at, Math.random());
    source.stop(at + length + 0.05);
  };

  // Memories: one chord per photo (D, B minor, G, A), gently arpeggiated.
  const chords = [
    [50, 57, 62, 66, 69, 76],
    [47, 54, 59, 62, 66, 74],
    [43, 50, 59, 62, 66, 71],
    [45, 52, 57, 62, 64, 73],
  ];
  const scene = celebrateAt / 1000 / chords.length;
  chords.forEach((chord, i) => {
    const at = start + i * scene;
    tone(chord[0] - 12, at, scene + 0.6, 0.16, "sine", 0.3);
    pad(chord.slice(1, 4), at, scene + 0.9, 0.018 + i * 0.004, 900 + i * 250);
    [1, 2, 3, 4, 5, 4].forEach((note, j) => piano(chord[note], at + (j * scene) / 6, j === 4 ? 0.15 : 0.1));
  });
  hiss(climax - 2.2, 2.4, 0.09, "highpass", 1500, 7000, 2.15); // rising swell

  // Celebration: full D major, drum pulse and a climbing bell tune.
  const beat = 0.45;
  [[50, 62, 66, 69], [55, 62, 67, 71], [57, 61, 64, 69], [50, 62, 66, 74]].forEach((chord, i) => {
    const at = climax + i * beat * 4;
    const length = i === 3 ? 3.6 : beat * 4 + 0.4;
    tone(chord[0] - 12, at, length, 0.22, "sine", 0.05);
    pad(chord, at, length, 0.03, 2600);
  });
  [74, 78, 81, 86, 83, 79, 83, 86, 85, 81, 85, 88, 86].forEach((midi, i) => {
    const at = climax + i * beat;
    piano(midi, at, 0.15);
    tone(midi + 12, at, 1.4, 0.035, "sine", 0.005);
  });
  for (let i = 0; i < 12; i++) tone(i % 4 === 0 ? 38 : 33, climax + i * beat, 0.35, i % 4 === 0 ? 0.3 : 0.14, "sine", 0.005);
  hiss(climax, 2.4, 0.12, "highpass", 5000, 3000, 0.01); // cymbal

  // Fireworks: a low thump with crackle, timed to each burst on screen.
  for (const ms of bursts) {
    const at = climax + ms / 1000;
    if (at > end - 0.5) continue;
    hiss(at, 0.9, 0.16, "lowpass", 900, 80, 0.008);
    for (let i = 0; i < 7; i++) hiss(at + 0.25 + Math.random() * 0.8, 0.05, 0.03, "highpass", 3500, 5000, 0.004);
  }

  const close = setTimeout(() => void ctx.close(), total - offset + 3000);
  // A blocked context stays "suspended".
  const allowed = new Promise<boolean>((resolve) => setTimeout(() => resolve(ctx.state === "running"), 300));
  return {
    allowed,
    setMuted: (muted) => void (muted ? ctx.suspend() : ctx.resume()),
    stop: () => {
      clearTimeout(close);
      if (ctx.state !== "closed") void ctx.close();
    },
  };
}
