import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styles from "../styles/Home.module.css";
import michael from "../imgs/michael.png";
import mouseHand from "../imgs/mouse_hand.avif";
import { TbCheck, TbCopy, TbMail } from "react-icons/tb";
import { useLang } from "../i18n";

const EMAIL = "cdlsmichael.16@gmail.com";

// "La creación" versión web: la mano del cursor y la mano humana se acercan
// hasta casi tocarse. Es la misma imagen en dos capas recortadas por la mitad;
// la propia luminosidad de la imagen sirve de máscara: el fondo negro queda
// transparente (se ve la cuadrícula) y lo blanco se mantiene.
const SPLIT = 41; // % donde termina el cursor y empieza la mano

const Creation = () => {
  const reduce = useReducedMotion();
  const drift = (dir) =>
    reduce
      ? {}
      : {
          animate: { x: [`${dir * 3}%`, "0%", `${dir * 3}%`] },
          transition: { duration: 4.5, ease: "easeInOut", repeat: Infinity, delay: 1.2 },
        };
  const layer = "absolute inset-0 w-full h-full select-none pointer-events-none";
  const lumaMask = {
    WebkitMaskImage: `url(${mouseHand})`,
    maskImage: `url(${mouseHand})`,
    maskMode: "luminance",
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
  };
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="relative w-[min(88vw,620px)] aspect-[675/275] opacity-90 [mask-image:linear-gradient(to_right,black_75%,transparent)]"
    >
      <motion.img src={mouseHand} alt="" draggable={false} className={layer}
        style={{ ...lumaMask, clipPath: `inset(0 ${100 - SPLIT}% 0 0)` }} {...drift(-1)} />
      <motion.img src={mouseHand} alt="" draggable={false} className={layer}
        style={{ ...lumaMask, clipPath: `inset(0 0 0 ${SPLIT}%)` }} {...drift(1)} />
    </motion.div>
  );
};

const Home = () => {
  const { r, t } = useLang();
  const [copied, setCopied] = useState(false);

  // Igual que en Contacto: abre Gmail con un correo nuevo dirigido a mí
  const gmailUrl =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(EMAIL)}` +
    `&su=${encodeURIComponent(t("Hola Michael, tengo una propuesta", "Hi Michael, I have a proposal"))}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* portapapeles no disponible */
    }
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: "-100vh",
      }}
      animate={{
        opacity: 1,
        y: "0vh",
      }}
      exit={{
        opacity: 0,
        y: "110vh",
      }}
      transition={{ duration: 0.4 }}
      className="relative z-10 flex flex-col items-center justify-center gap-10 sm:gap-14 pb-24"
    >
      <div className="text-center md:text-start flex flex-col md:flex-row items-center gap-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold lg:text-6xl">
            {r("¡Hola!", "Hi!")}
          </h1>
          <p className="text-5xl md:text-6xl font-semibold lg:text-7xl">
            {r("Soy Michael", "I'm Michael")}
          </p>
          <div className={styles.container}>
            <div
              className={`sm:text-6xl lg:text-7xl text-5xl ${styles.typed_out}`}
            >
              Full Stack <br /> Developer
            </div>
          </div>
        </div>
        <div>
          <img
            src={michael}
            alt="michael"
            className="w-44 sm:w-60 aspect-[3/4] object-cover object-[50%_30%] grayscale contrast-110 brightness-95 border border-ink-700"
          />
          
        </div>
        <div className="hidden absolute top-6 left-1/2 -translate-x-1/2 sm:flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-16 bg-gradient-to-r from-transparent to-ink-600" />
          <a
            href={gmailUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-ink-300 hover:text-ink-50 transition-colors"
          >
            <TbMail className="text-lg text-ink-500 group-hover:text-accent-400 transition-colors" strokeWidth={1.5} />
            <span className="relative">
              {EMAIL}
              <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-accent-400 transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </a>
          <button
            type="button"
            onClick={copy}
            aria-label={t("Copiar correo", "Copy email")}
            className="inline-flex items-center gap-1.5 px-2 py-1 border border-ink-800 text-xs font-mono uppercase tracking-widest text-ink-400 hover:text-ink-50 hover:border-ink-600 transition-colors"
          >
            {copied ? <TbCheck className="text-accent-400" /> : <TbCopy />}
            {copied ? t("Copiado", "Copied") : t("Copiar", "Copy")}
          </button>
          <span aria-hidden="true" className="h-px w-16 bg-gradient-to-l from-transparent to-ink-600" />
        </div>
      </div>
      <Creation />
    </motion.div>
  );
};

export default Home;
