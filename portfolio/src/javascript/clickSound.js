// Sonido de click: un "clic" nítido y corto, como un switch de mouse/teclado.
// Suena al presionar y, más suave, al soltar.
//
// Los sonidos se pre-renderizan una sola vez (OfflineAudioContext) como buffers.
// En cada click solo se reproduce un buffer ya hecho: no depende de programar
// envolventes en un instante exacto, así que aunque el navegador vaya cargado
// (muchos clicks seguidos, animaciones) el sonido siempre sale completo.
let ctx = null;
let master = null;
const buffers = { down: [], up: [] };
const VARIANTS = 4; // leve variación de tono para que no suene robótico

const RATE = 44100;
const LENGTH = 0.05; // segundos

// Envolvente: ataque de 1 ms (sin "pop") y caída exponencial rápida
function envelope(c, t, peak, decay) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.001);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  return g;
}

function noise(c) {
  const len = Math.floor(c.sampleRate * 0.04);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

// Golpe de ruido filtrado: el "tic" del switch
function snap(c, dest, t, freq, peak, decay) {
  const src = c.createBufferSource();
  src.buffer = noise(c);
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = freq;
  bp.Q.value = 1.4;
  src.connect(bp).connect(envelope(c, t, peak, decay)).connect(dest);
  src.start(t);
  src.stop(t + decay + 0.01);
}

// Resonancia corta y aguda: le da el brillo plástico
function ping(c, dest, t, freq, peak, decay) {
  const osc = c.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.8, t + decay);
  osc.connect(envelope(c, t, peak, decay)).connect(dest);
  osc.start(t);
  osc.stop(t + decay + 0.01);
}

function render(kind, v) {
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const c = new Offline(1, Math.floor(RATE * LENGTH), RATE);
  const lp = c.createBiquadFilter(); // quita solo el siseo extremo
  lp.type = "lowpass";
  lp.frequency.value = 11000;
  lp.connect(c.destination);
  const t = 0.001;
  if (kind === "down") {
    snap(c, lp, t, 4200 * v, 0.55, 0.012);
    ping(c, lp, t, 3100 * v, 0.07, 0.025);
    ping(c, lp, t, 1500 * v, 0.05, 0.012);
  } else {
    // Al soltar: el mismo clic, más agudo y más suave
    snap(c, lp, t, 5400 * v, 0.28, 0.009);
    ping(c, lp, t, 3600 * v, 0.035, 0.018);
  }
  return c.startRendering();
}

async function prerender() {
  const jobs = [];
  for (let i = 0; i < VARIANTS; i++) {
    const v = 0.96 + (0.08 * i) / (VARIANTS - 1);
    jobs.push(render("down", v).then((b) => buffers.down.push(b)));
    jobs.push(render("up", v).then((b) => buffers.up.push(b)));
  }
  await Promise.all(jobs);
}

function schedule(kind) {
  const list = buffers[kind];
  if (!list.length) return;
  const src = ctx.createBufferSource();
  src.buffer = list[(Math.random() * list.length) | 0];
  src.connect(master);
  src.start(); // "ahora": si llega tarde, igual suena entero
}

// El navegador suspende el audio hasta un gesto del usuario y a veces lo vuelve
// a suspender (pestaña en segundo plano, inactividad).
function play(kind) {
  if (ctx.state === "running") return schedule(kind);
  ctx.resume().then(() => schedule(kind)).catch(() => {});
}

export function initClickSound() {
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: "interactive" });
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    prerender().catch(() => {});
  } catch {
    return () => {};
  }

  const safe = (kind) => {
    try {
      play(kind);
    } catch {
      /* audio no disponible */
    }
  };
  const onDown = (e) => e.button === 0 && safe("down"); // solo click izquierdo
  const onUp = (e) => e.button === 0 && safe("up");
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  return () => {
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
  };
}
