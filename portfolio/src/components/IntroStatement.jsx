import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import cobra from "../imgs/cobra_icon.png";
import lit from "../imgs/lit-element.png";
import react from "../imgs/react.png";
import claudeCode from "../imgs/claudecode_dog.jpg";
import { useLang } from "../i18n";

// Frase en segmentos: texto normal, texto destacado ("strong") o insignia con logo ("badge").
const badges = {
  // underline: subraya el nombre; suffix: puntuación pegada fuera del subrayado
  cobra: { badge: cobra, label: "Cobra Perú", suffix: ",", underline: true, tile: "bg-white p-[3px] object-contain" },
  lit: { badge: lit, label: "Lit", tile: "bg-white p-[3px] object-contain" },
  react: { badge: react, label: "React", tile: "bg-ink-700 p-1 object-contain" },
  claude: { badge: claudeCode, label: "Claude Code.", tile: "object-cover object-top" },
};

const statements = {
  es: [
    "Soy Michael,",
    { strong: "Full-Stack Developer" },
    "en Lima. Hoy construyo SIGO, un ERP logístico multipaís en",
    badges.cobra,
    "con",
    badges.lit,
    "y",
    badges.react,
    ". Fuera del trabajo creo apps de escritorio y móviles, y las saco adelante junto a",
    badges.claude,
  ],
  en: [
    "I'm Michael, a",
    { strong: "Full-Stack Developer" },
    "based in Lima. Today I build SIGO, a multi-country logistics ERP at",
    badges.cobra,
    "with",
    badges.lit,
    "and",
    badges.react,
    ". Outside of work I build desktop and mobile apps, and I ship them alongside",
    badges.claude,
  ],
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.25 } },
  exit: { transition: { staggerChildren: 0.006 } },
};

const word = {
  hidden: { opacity: 0, y: "-0.5em", filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  // Al cambiar de idioma cada palabra baja y se va, como un reloj mecánico
  exit: { opacity: 0, y: "0.6em", filter: "blur(4px)", transition: { duration: 0.18, ease: "easeIn" } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.6, rotate: -8 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 420, damping: 18 },
  },
  exit: { opacity: 0, y: "0.6em", scale: 0.8, transition: { duration: 0.18, ease: "easeIn" } },
};

const IntroStatement = () => {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const statement = statements[lang];

  // Cada palabra es un span animado; la puntuación inicial se pega a la palabra anterior.
  const items = [];
  statement.forEach((seg, i) => {
    if (typeof seg === "string") {
      seg.split(" ").filter(Boolean).forEach((w, j) => {
        const glued = j === 0 && /^[,.]/.test(w);
        items.push(
          <motion.span key={`${i}-${j}`} variants={word} className={`inline-block ${glued ? "-ml-[0.25em]" : ""}`}>
            {w}
          </motion.span>
        );
      });
    } else if (seg.strong) {
      seg.strong.split(" ").forEach((w, j) => {
        items.push(
          <motion.span key={`${i}-${j}`} variants={word} className="inline-block text-accent-400">
            {w}
          </motion.span>
        );
      });
    } else {
      items.push(
        <span key={i} className="inline-flex items-baseline gap-[0.3em] whitespace-nowrap">
          <motion.img
            variants={pop}
            src={seg.badge}
            alt=""
            className={`inline-block self-center w-[0.95em] h-[0.95em] rounded-[4px] ${seg.tile}`}
          />
          <motion.span variants={word} className="inline-block text-ink-50">
            <span
              className={
                seg.underline
                  ? "underline decoration-accent-400 decoration-[0.07em] underline-offset-[0.18em]"
                  : undefined
              }
            >
              {seg.label}
            </span>
            {seg.suffix}
          </motion.span>
        </span>
      );
    }
  });

  return (
    <AnimatePresence mode="wait">
    <motion.p
      key={lang}
      initial={reduce ? false : "hidden"}
      animate="show"
      exit={reduce ? undefined : "exit"}
      variants={container}
      className="flex flex-wrap gap-x-[0.25em] gap-y-1 text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.25] tracking-tight text-ink-300"
    >
      {items}
    </motion.p>
    </AnimatePresence>
  );
};

export default IntroStatement;
