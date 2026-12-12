import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Cada letra es una "ficha" de reloj mecánico: la vieja baja y sale,
// la nueva entra desde arriba con un pequeño rebote, en cascada.
const char = {
  enter: { y: "-105%", opacity: 0 },
  center: (i) => ({
    y: "0%",
    opacity: 1,
    transition: {
      delay: Math.min(i * 0.018, 0.4),
      type: "spring",
      stiffness: 520,
      damping: 24,
    },
  }),
  exit: (i) => ({
    y: "105%",
    opacity: 0,
    transition: { delay: Math.min(i * 0.008, 0.12), duration: 0.16, ease: "easeIn" },
  }),
};

const Roll = ({ text }) => {
  const reduce = useReducedMotion();
  if (reduce || typeof text !== "string") return text;

  let index = 0;
  const words = text.split(" ");

  return (
    <>
      <span className="sr-only">{text}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={text} aria-hidden="true" initial="enter" animate="center" exit="exit">
          {words.map((word, w) => (
            <React.Fragment key={w}>
              {w > 0 && " "}
              {word && (
                // clip-path recorta la ficha sin mover la línea base del texto
                <span className="inline-block whitespace-nowrap [clip-path:inset(-0.05em_-0.15em)]">
                  {[...word].map((c, k) => (
                    <motion.span key={k} custom={index++} variants={char} className="inline-block">
                      {c}
                    </motion.span>
                  ))}
                </span>
              )}
            </React.Fragment>
          ))}
        </motion.span>
      </AnimatePresence>
    </>
  );
};

export default Roll;
