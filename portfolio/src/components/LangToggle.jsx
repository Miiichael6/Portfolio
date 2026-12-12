import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n";

const options = [
  { value: "es", label: "ES", name: "Español" },
  { value: "en", label: "EN", name: "English" },
];

// Selector de idioma ES / EN con un indicador que se desliza.
const LangToggle = ({ className = "" }) => {
  const { lang, setLang, t } = useLang();

  return (
    <div role="group" aria-label={t("Idioma", "Language")} className={`flex gap-1 ${className}`}>
      {options.map((opt) => {
        const active = lang === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLang(opt.value)}
            aria-pressed={active}
            aria-label={opt.name}
            className={`relative flex items-center justify-center h-11 w-11 rounded-[2px] font-mono text-xs font-semibold tracking-widest transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 ${
              active ? "text-ink-950" : "text-ink-300 hover:text-ink-50 hover:bg-ink-600/60"
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-active"
                className="absolute inset-0 rounded-[2px] bg-ink-50"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <span className="relative">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LangToggle;
