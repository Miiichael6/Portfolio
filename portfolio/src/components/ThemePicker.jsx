import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TbCheck, TbPalette } from "react-icons/tb";
import { THEMES, applyTheme, getThemeId } from "../javascript/theme";
import { useLang } from "../i18n";
import Roll from "./Roll";

// Botón con paleta: abre una cuadrícula de colores para elegir el acento del sitio.
const ThemePicker = ({ className = "", placement = "top", size = "h-11 w-11" }) => {
  const { t, tx } = useLang();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(getThemeId);
  const ref = useRef(null);

  // Cerrar con click fuera o Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (id) => {
    applyTheme(id);
    setCurrent(id);
  };

  const active = THEMES.find((th) => th.id === current) ?? THEMES[0];
  const above = placement === "top";

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t("Elegir color", "Choose color")}
        className={`group relative flex items-center justify-center ${size} rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
          open ? "bg-ink-900 text-ink-50" : "text-ink-300 hover:text-ink-50 hover:bg-ink-600/60"
        }`}
      >
        <TbPalette className="text-[22px]" strokeWidth={1.5} />
        {/* Muestra del color actual */}
        <span className="absolute bottom-1.5 right-1.5 w-2 h-2 bg-accent-400 shadow-[0_0_6px] shadow-accent-400" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t("Paleta de colores", "Color palette")}
            initial={{ opacity: 0, y: above ? 8 : -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: above ? 8 : -8, scale: 0.96, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className={`absolute right-0 z-50 w-[248px] p-3 border border-ink-700 bg-ink-900/95 backdrop-blur-md shadow-2xl shadow-black/60 ${
              above ? "bottom-full mb-3 origin-bottom-right" : "top-full mt-3 origin-top-right"
            }`}
          >
            <div className="flex items-baseline justify-between mb-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-500">
                {t("Color", "Color")}
              </p>
              <p className="text-xs font-medium text-accent-300">
                <Roll text={tx(active.name)} />
              </p>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {THEMES.map((th) => {
                const selected = th.id === current;
                return (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => choose(th.id)}
                    aria-label={tx(th.name)}
                    aria-pressed={selected}
                    title={tx(th.name)}
                    style={{
                      background: `linear-gradient(135deg, ${th[300]}, ${th[500]})`,
                      boxShadow: selected ? `0 0 14px -2px ${th[400]}` : undefined,
                    }}
                    className={`relative aspect-square flex items-center justify-center transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-50 ${
                      selected ? "ring-2 ring-ink-50 ring-offset-2 ring-offset-ink-900" : ""
                    }`}
                  >
                    {selected && <TbCheck className="text-ink-950 text-lg" strokeWidth={2.5} />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemePicker;
