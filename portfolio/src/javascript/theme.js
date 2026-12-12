// Paletas de acento. Se aplican como variables CSS (--accent-300…600, en "r g b")
// que Tailwind usa en las clases accent-*.
export const THEMES = [
  { id: "blue", name: { es: "Azul", en: "Blue" }, 300: "#8ecbff", 400: "#4da8ff", 500: "#2b8cff", 600: "#1a6fe0" },
  { id: "cyan", name: { es: "Cian", en: "Cyan" }, 300: "#8af0ff", 400: "#3ddcf5", 500: "#14bcd8", 600: "#0e96ad" },
  { id: "green", name: { es: "Verde", en: "Green" }, 300: "#8ff0b0", 400: "#4ade80", 500: "#22c55e", 600: "#16a34a" },
  { id: "lime", name: { es: "Lima", en: "Lime" }, 300: "#dcf98a", 400: "#c4f04a", 500: "#a8d828", 600: "#84b015" },
  { id: "yellow", name: { es: "Amarillo", en: "Yellow" }, 300: "#fde68a", 400: "#facc15", 500: "#eab308", 600: "#ca8a04" },
  { id: "orange", name: { es: "Naranja", en: "Orange" }, 300: "#fdba74", 400: "#fb923c", 500: "#f97316", 600: "#ea580c" },
  { id: "red", name: { es: "Rojo", en: "Red" }, 300: "#fca5a5", 400: "#f87171", 500: "#ef4444", 600: "#dc2626" },
  { id: "rose", name: { es: "Rosa rojo", en: "Rose" }, 300: "#fda4af", 400: "#fb7185", 500: "#f43f5e", 600: "#e11d48" },
  { id: "pink", name: { es: "Rosa SaaS", en: "SaaS Pink" }, 300: "#f9a8d4", 400: "#f472b6", 500: "#ec4899", 600: "#db2777" },
  { id: "violet", name: { es: "Morado", en: "Violet" }, 300: "#c4b5fd", 400: "#a78bfa", 500: "#8b5cf6", 600: "#7c3aed" },
];

const STORAGE_KEY = "accent";

const toRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

export function getThemeId() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return THEMES.some((t) => t.id === saved) ? saved : THEMES[0].id;
}

export function applyTheme(id) {
  const theme = THEMES.find((t) => t.id === id) ?? THEMES[0];
  const root = document.documentElement.style;
  [300, 400, 500, 600].forEach((shade) => root.setProperty(`--accent-${shade}`, toRgb(theme[shade])));
  localStorage.setItem(STORAGE_KEY, theme.id);
  window.dispatchEvent(new CustomEvent("themechange", { detail: theme.id }));
}

// Llamar antes de renderizar para que no parpadee el color por defecto
export function initTheme() {
  applyTheme(getThemeId());
}
