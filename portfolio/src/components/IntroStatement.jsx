import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import lit from "../imgs/lit-element.png";
import react from "../imgs/react.png";
import expo from "../imgs/expo.jpg";
import claudeCode from "../imgs/claudecode_dog.jpg";

// Frase en segmentos: texto normal, texto destacado ("strong") o insignia con logo ("badge").
const statement = [
  "Soy Michael,",
  { strong: "Full-Stack Developer" },
  "en Lima. Hoy construyo SIGO, un ERP logístico multipaís en Cobra Perú, con",
  { badge: lit, label: "Lit", tile: "bg-white p-[3px] object-contain" },
  "y",
  { badge: react, label: "React", tile: "bg-ink-700 p-1 object-contain" },
  ". Fuera del trabajo creo apps de escritorio con Electron y móviles con",
  { badge: expo, label: "Expo", tile: "object-cover" },
  ", y las saco adelante junto a",
  { badge: claudeCode, label: "Claude Code.", tile: "object-cover object-top" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.25 } },
};

const word = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const pop = {
  hidden: { opacity: 0, scale: 0.6, rotate: -8 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 420, damping: 18 },
  },
};

const IntroStatement = () => {
  const reduce = useReducedMotion();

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
            {seg.label}
          </motion.span>
        </span>
      );
    }
  });

  return (
    <motion.p
      initial={reduce ? false : "hidden"}
      animate="show"
      variants={container}
      className="flex flex-wrap gap-x-[0.25em] gap-y-1 text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.25] tracking-tight text-ink-300"
    >
      {items}
    </motion.p>
  );
};

export default IntroStatement;
