// Sonido de click sintetizado con Web Audio (sin archivos de audio).
let ctx = null;

function playClick() {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  const t = ctx.currentTime;

  // "Tic" tonal corto con caída de tono
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(1800, t);
  osc.frequency.exponentialRampToValueAtTime(600, t + 0.03);
  gain.gain.setValueAtTime(0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.06);

  // Golpe de ruido muy breve para que suene "mecánico"
  const len = Math.floor(ctx.sampleRate * 0.015);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const noise = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const nGain = ctx.createGain();
  noise.buffer = buf;
  filter.type = "highpass";
  filter.frequency.value = 2000;
  nGain.gain.value = 0.08;
  noise.connect(filter).connect(nGain).connect(ctx.destination);
  noise.start(t);
}

export function initClickSound() {
  const onDown = (e) => {
    if (e.button !== 0) return; // solo click izquierdo
    try {
      playClick();
    } catch {
      /* audio no disponible */
    }
  };
  window.addEventListener("pointerdown", onDown);
  return () => window.removeEventListener("pointerdown", onDown);
}
