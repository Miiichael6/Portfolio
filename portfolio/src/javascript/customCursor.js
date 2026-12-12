// Cursor personalizado: flecha oscura que rebota al hacer click y suelta chispas.
const CLICKABLE =
  'a, button, [role="button"], label, select, summary, .cursor-pointer, input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"]';
const TEXT_INPUT =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';
// Chispas en blanco + los tonos del acento elegido (variables CSS de theme.js)
const sparkColors = () => {
  const css = getComputedStyle(document.documentElement);
  return [
    "rgb(255 255 255)",
    ...[300, 400, 500].map((s) => `rgb(${css.getPropertyValue(`--accent-${s}`).trim()})`),
  ];
};

// Relleno negro con brillo diagonal y contorno blanco puro
const ARROW = `<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="cc-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3a55"/><stop offset="0.45" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient></defs><path d="M4.04 4.69a.5.5 0 0 1 .65-.65l16 6.5a.5.5 0 0 1-.06.95l-6.13 1.58a2 2 0 0 0-1.43 1.43l-1.58 6.13a.5.5 0 0 1-.95.06z" fill="url(#cc-fill)" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

function sparks(x, y) {
  const count = 10;
  const SPARK_COLORS = sparkColors();
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "cursor-spark";
    const size = 2 + Math.random() * 3;
    const color = SPARK_COLORS[(Math.random() * SPARK_COLORS.length) | 0];
    el.style.width = el.style.height = `${size}px`;
    el.style.background = color;
    el.style.boxShadow = `0 0 4px ${color}, 0 0 10px ${color}`;
    document.body.appendChild(el);

    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = 18 + Math.random() * 26;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist + 6; // leve caída por "gravedad"
    const start = `translate(${x - size / 2}px, ${y - size / 2}px)`;

    el.animate(
      [
        { transform: `${start} scale(1)`, opacity: 1 },
        { transform: `${start} translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0 },
      ],
      { duration: 380 + Math.random() * 220, easing: "cubic-bezier(.15,.8,.3,1)" }
    ).onfinish = () => el.remove();
  }
}

export function initCustomCursor() {
  // Solo en dispositivos con mouse; en táctil se deja el cursor nativo.
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const root = document.createElement("div");
  root.className = "custom-cursor is-hidden";
  root.innerHTML = ARROW;
  document.body.appendChild(root);
  document.documentElement.classList.add("has-custom-cursor");
  const arrow = root.firstElementChild;

  const move = (e) => {
    // Punta de la flecha en (4,4) del SVG
    root.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    const target = e.target instanceof Element ? e.target : null;
    root.classList.toggle("is-hidden", !!target?.closest(TEXT_INPUT));
    root.classList.toggle("is-hover", !!target?.closest(CLICKABLE));
  };

  const down = (e) => {
    if (e.button !== 0) return;
    arrow.animate([{ transform: "scale(1)" }, { transform: "scale(0.72)" }], {
      duration: 90,
      easing: "ease-out",
      fill: "forwards",
    });
    sparks(e.clientX, e.clientY);
  };

  const up = () => {
    // Rebote con sobrepaso al soltar
    arrow.animate(
      [
        { transform: "scale(0.72)" },
        { transform: "scale(1.22)", offset: 0.4 },
        { transform: "scale(0.92)", offset: 0.7 },
        { transform: "scale(1)" },
      ],
      { duration: 420, easing: "ease-out", fill: "forwards" }
    );
  };

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down);
  window.addEventListener("pointerup", up);
  document.addEventListener("mouseleave", () => root.classList.add("is-hidden"));
}
