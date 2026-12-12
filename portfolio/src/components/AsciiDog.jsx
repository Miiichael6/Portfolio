import { useEffect, useRef } from "react";

// Perro procedural que persigue una pelota, dibujado en un canvas oculto
// y convertido a ASCII cada frame.
const RAMP = " .:tfw#@";
const FONT_PX = 6;
const FONT = `${FONT_PX}px ui-monospace, Menlo, Consolas, monospace`;
const BOX_W = 360; // tamaño del recuadro en px
const BOX_H = 180;
const SCALE = 1.3; // tamaño del perro
const FPS = 30;

export default function AsciiDog({ className = "" }) {
  const preRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const big = document.createElement("canvas");
    big.width = BOX_W;
    big.height = BOX_H;
    const ctx = big.getContext("2d", { willReadFrequently: true });
    ctx.font = FONT;
    const cellW = ctx.measureText("M").width;
    const cols = Math.floor(BOX_W / cellW);
    const rows = Math.floor(BOX_H / FONT_PX);

    // Mundo en unidades sin escalar
    const W = BOX_W / SCALE;
    const ground = BOX_H / SCALE - 6;
    const MOUTH = 50; // distancia del centro del cuerpo a la boca

    const dog = { x: W * 0.3, y: 0, vy: 0, dir: 1, phase: 0, speed: 0 };
    const ball = { x: W * 0.7, y: 40, vx: 1.5, vy: 2, r: 6, held: false, holdT: 0 };

    const throwBall = () => {
      const goRight = dog.x < W / 2;
      ball.held = false;
      ball.x = dog.x + dog.dir * MOUTH;
      ball.y = 44;
      ball.vx = (goRight ? 1 : -1) * (1.5 + Math.random() * 2.5);
      ball.vy = 4 + Math.random() * 4;
    };

    const update = () => {
      // Pelota (y = altura sobre el suelo)
      if (ball.held) {
        ball.holdT--;
        ball.x = dog.x + dog.dir * MOUTH;
        ball.y = dog.y + 38;
        if (ball.holdT <= 0) throwBall();
      } else {
        ball.vy -= 0.3;
        ball.x += ball.vx;
        ball.y += ball.vy;
        if (ball.y < 0) {
          ball.y = 0;
          ball.vy = Math.abs(ball.vy) * 0.6;
          ball.vx *= 0.9;
          if (ball.vy < 0.8) ball.vy = 0;
        }
        if (ball.x < ball.r || ball.x > W - ball.r) {
          ball.vx *= -0.8;
          ball.x = Math.max(ball.r, Math.min(W - ball.r, ball.x));
        }
      }

      // Perro: con la pelota pasea hacia el lado opuesto; sin ella, lleva la boca a la pelota
      let target;
      if (ball.held) target = dog.dir > 0 ? W - 70 : 70;
      else {
        const side = ball.x > dog.x ? 1 : -1;
        target = ball.x - side * MOUTH;
      }
      const dx = target - dog.x;
      if (Math.abs(dx) > 8) dog.dir = Math.sign(dx);
      if (!ball.held) dog.dir = ball.x > dog.x ? 1 : -1; // siempre mirando a la pelota
      const want = Math.min(4, Math.abs(dx) * 0.06 + 0.8);
      dog.speed += ((Math.abs(dx) > 6 ? want : 0) - dog.speed) * 0.1;
      dog.x += Math.sign(dx) * dog.speed;
      dog.x = Math.max(55, Math.min(W - 55, dog.x));
      dog.phase += 0.1 + dog.speed * 0.08;

      // Saltar hacia la pelota cuando está en el aire y cerca
      if (dog.y === 0 && !ball.held && Math.abs(dx) < 40 && ball.y > 50 && ball.vy < 1) {
        dog.vy = 5.5;
      }
      dog.vy -= 0.35;
      dog.y = Math.max(0, dog.y + dog.vy);
      if (dog.y === 0) dog.vy = 0;

      // Atraparla: en el aire a la altura de la boca, o en el suelo bajando la cabeza
      const mouthX = dog.x + dog.dir * MOUTH;
      const near = Math.abs(mouthX - ball.x) < 14;
      const inAir = Math.abs(dog.y + 38 - ball.y) < 20;
      const onGround = ball.y < 12 && dog.y === 0;
      if (!ball.held && near && (inAir || onGround)) {
        ball.held = true;
        ball.holdT = 90 + Math.random() * 60;
        dog.dir = dog.x < W / 2 ? 1 : -1;
      }
    };

    const limb = (x, y, a1, a2, len) => {
      const kx = x + Math.sin(a1) * len;
      const ky = y + Math.cos(a1) * len;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(kx, ky);
      ctx.lineTo(kx + Math.sin(a1 + a2) * len, ky + Math.cos(a1 + a2) * len);
      ctx.stroke();
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, BOX_W, BOX_H);
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      ctx.fillStyle = ctx.strokeStyle = "#fff";
      ctx.lineCap = ctx.lineJoin = "round";

      // Suelo
      ctx.fillStyle = "#666";
      ctx.fillRect(0, ground + 2, W, 2);
      ctx.fillStyle = "#fff";

      // Pelota
      ctx.beginPath();
      ctx.arc(ball.x, ground - ball.r - ball.y, ball.r, 0, Math.PI * 2);
      ctx.fill();

      // Perro (dibujado mirando a la derecha, espejado si va a la izquierda)
      const p = dog.phase;
      const run = Math.min(1, dog.speed / 2);
      const airborne = dog.y > 0;
      const sniff = !ball.held && ball.y < 12 && dog.speed < 1.5 ? 8 : 0; // baja la cabeza
      const bodyY = ground - 30 - dog.y + Math.sin(p * 2) * 2 * run;
      ctx.save();
      ctx.translate(dog.x, 0);
      ctx.scale(dog.dir, 1);

      // Patas (galope: delanteras y traseras desfasadas)
      ctx.lineWidth = 6;
      const tuck = airborne ? 0.7 : 0;
      const swing = (o) => (airborne ? 0 : Math.sin(p + o) * 0.8 * run);
      limb(22, bodyY + 6, swing(0.4) + tuck, -0.3, 12);
      limb(16, bodyY + 6, swing(0.9) + tuck, -0.3, 12);
      limb(-22, bodyY + 6, swing(-2.6) - tuck, 0.5, 12);
      limb(-16, bodyY + 6, swing(-3.1) - tuck, 0.5, 12);

      // Cuerpo
      ctx.beginPath();
      ctx.ellipse(0, bodyY, 32, 12, Math.sin(p) * 0.06 * run, 0, Math.PI * 2);
      ctx.fill();

      // Cuello y cabeza
      const hy = bodyY - 18 + sniff + Math.sin(p * 2) * 1.5 * run;
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(22, bodyY - 2);
      ctx.lineTo(36, hy + 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(40, hy, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(52, hy + 4, 9, 5.5, 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Oreja que rebota
      ctx.beginPath();
      ctx.moveTo(34, hy - 8);
      ctx.lineTo(28 - Math.sin(p) * 4 * run, hy + 6 - Math.cos(p) * 3 * run);
      ctx.lineTo(40, hy - 4);
      ctx.fill();

      // Ojo (hueco)
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(44, hy - 3, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";

      // Cola moviéndose
      const wag = Math.sin(performance.now() / 70) * 0.6;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-30, bodyY - 4);
      ctx.quadraticCurveTo(-42, bodyY - 10, -46 - Math.sin(wag) * 4, bodyY - 22 + Math.cos(wag) * 6);
      ctx.stroke();
      ctx.restore();
    };

    const toAscii = () => {
      const { data } = ctx.getImageData(0, 0, BOX_W, BOX_H);
      let out = "";
      for (let r = 0; r < rows; r++) {
        const y0 = r * FONT_PX;
        for (let c = 0; c < cols; c++) {
          const x0 = Math.floor(c * cellW);
          const x1 = Math.floor((c + 1) * cellW);
          let sum = 0, n = 0;
          for (let y = y0; y < y0 + FONT_PX; y++) {
            for (let x = x0; x < x1; x++) {
              sum += data[(y * BOX_W + x) * 4];
              n++;
            }
          }
          const lum = sum / (n * 255);
          out += RAMP[Math.min(RAMP.length - 1, Math.floor(lum * RAMP.length))];
        }
        out += "\n";
      }
      if (preRef.current) preRef.current.textContent = out;
    };

    let raf = 0, last = 0;
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 1000 / FPS) return;
      last = t;
      update(); // 2 pasos de física por frame = misma velocidad en 60Hz o 144Hz
      update();
      draw();
      toAscii();
    };
    raf = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <pre
      ref={preRef}
      aria-hidden="true"
      className={`hidden md:block fixed bottom-4 left-4 overflow-hidden pointer-events-none select-none z-10 m-0 ${className}`}
      style={{ font: FONT, lineHeight: `${FONT_PX}px`, width: BOX_W, height: BOX_H }}
    />
  );
}
