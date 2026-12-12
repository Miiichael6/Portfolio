import React from "react";
import { motion, useReducedMotion } from "framer-motion";
// import peru from "../imgs/peru_flag.png";
import styles from "../styles/Profile.module.css";
import experiencia, { education, languages } from "../javascript/experience.js";
import CV from "../download/CV.pdf";
import { TbArrowDown, TbCode, TbDownload, TbLanguage } from "react-icons/tb";
import IntroStatement from "../components/IntroStatement";
import { useLang } from "../i18n";

// Aparece al entrar en pantalla: sube, se enfoca y se hace visible.
const reveal = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = (gap = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
});

const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.15 } };

const Eyebrow = ({ children }) => (
  <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-ink-500">{children}</p>
);

const SideTitle = ({ children }) => (
  <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-ink-400">{children}</h3>
);

// Barra de progreso por niveles (A1 → B2): los segmentos se llenan en cascada
// al entrar en pantalla y el nivel actual queda resaltado.
const LevelProgress = ({ levels, current }) => {
  const reduce = useReducedMotion();
  return (
    <div className="mt-3" role="img" aria-label={`${levels[0]} – ${levels[levels.length - 1]}: ${levels[current]}`}>
      <div className="flex gap-1">
        {levels.map((lvl, i) => (
          <div key={lvl} className="relative h-1.5 flex-1 bg-ink-800 overflow-hidden">
            {i <= current && (
              <motion.div
                className={`absolute inset-0 origin-left bg-accent-400 ${i === current ? "shadow-[0_0_10px_rgb(var(--accent-400)/0.8)]" : ""}`}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.25, duration: 0.35, ease: "easeOut" }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-1 font-mono text-[11px]">
        {levels.map((lvl, i) => (
          <span
            key={lvl}
            className={`flex-1 ${i === current ? "text-accent-400 font-bold" : i < current ? "text-ink-300" : "text-ink-600"}`}
          >
            {lvl}
          </span>
        ))}
      </div>
    </div>
  );
};

const Profile = () => {
  const { t, tx, r, rx } = useLang();
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{
        opacity: 0,
        // x: "-100vh",
        x: "-100vh",
      }}
      animate={{
        opacity: 1,
        x: "0vh",
      }}
      exit={{
        opacity: 0,
        y: "110vh",
      }}
      transition={{ type: "spring", duration: 0.4 }}
      className={`relative w-full overflow-auto ${styles.scrollbar} overflow-x-hidden lg:snap-y lg:snap-mandatory`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-24 sm:pt-6 lg:pt-0 pb-24 lg:pb-0">
        <section className="relative min-h-[calc(100svh-6rem)] sm:min-h-[calc(100svh-1.5rem)] lg:min-h-[100svh] lg:snap-start flex flex-col justify-center pb-28">
          <h1 className="sr-only">{r("¿Quién soy?", "Who am I?")}</h1>
          <Eyebrow>{r("¿Quién soy?", "Who am I?")}</Eyebrow>
          <IntroStatement />

          {/* Indicador centrado abajo: rebota suave para invitar a bajar; se detiene al pasar el cursor */}
          <div className="absolute bottom-6 sm:bottom-28 inset-x-0 flex justify-center">
            <motion.a
              href="#experiencia"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("experiencia")?.scrollIntoView({ behavior: "smooth" });
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, 0, 8, 0, 4, 0] }}
              whileHover={{ y: 0, scale: 1.04 }}
              transition={
                reduceMotion
                  ? { delay: 1.8 }
                  : {
                      opacity: { delay: 1.8, duration: 0.4 },
                      y: { delay: 2.2, duration: 1.6, times: [0, 0.3, 0.5, 0.7, 0.85, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 },
                    }
              }
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-ink-700 bg-ink-950/60 backdrop-blur-sm font-mono text-xs uppercase tracking-[0.2em] text-ink-300 hover:text-ink-50 hover:border-accent-400 transition-colors"
            >
              {r("Ver experiencia", "View experience")}
              <TbArrowDown className="text-base text-accent-400" />
            </motion.a>
          </div>
        </section>

        <motion.section id="experiencia" className="scroll-mt-20 lg:scroll-mt-0 lg:snap-start lg:min-h-[100svh] lg:pt-10 lg:pb-28" variants={stagger(0.12)} {...inView}>
          <motion.header
            variants={reveal}
            className="flex flex-wrap items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-ink-500">{r("01 — Trayectoria", "01 — Career")}</p>
              <h2 className="text-4xl md:text-5xl text-ink-50">{r("Currículum", "Resume")}</h2>
              <p className="mt-3 text-ink-400">Michael Canales · {r("Desarrollador Full Stack", "Full Stack Developer")}</p>
            </div>
            <a
              href={CV}
              download="Michael-Canales-CV"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[3px] bg-ink-50 text-ink-950 font-semibold shadow-lg shadow-black/40 hover:bg-white hover:-translate-y-0.5 transition"
            >
              <TbDownload className="text-lg" strokeWidth={2} />
              {r("Descargar PDF", "Download PDF")}
            </a>
          </motion.header>

          <div className="grid gap-14 lg:gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            {/* Línea de tiempo */}
            <ol className="relative border-l border-ink-800 ml-1.5">
              {experiencia.map((job) => (
                <motion.li key={job.company} variants={reveal} className="relative pl-10 pb-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[6.5px] top-1.5 w-3 h-3 rounded-full bg-accent-400 ring-4 ring-ink-950 shadow-[0_0_12px] shadow-accent-400/70"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    {job.logo && (
                      <img src={job.logo} alt="" className="w-7 h-7 rounded-md bg-white object-contain p-0.5" />
                    )}
                    <span className="font-semibold uppercase tracking-wide text-ink-50">{job.company}</span>
                    {job.current && (
                      <span className="px-2 py-0.5 rounded-[3px] border border-accent-400/40 bg-accent-400/10 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-300">
                        {r("Actual", "Current")}
                      </span>
                    )}
                    <span className="ml-auto text-sm text-ink-400 tabular-nums">{rx(job.period)}</span>
                  </div>
                  {job.subtitle && <p className="mt-1.5 text-xs text-ink-500">{rx(job.subtitle)}</p>}
                  <h3 className="mt-3 text-xl font-bold text-ink-50">{rx(job.role)}</h3>

                  <motion.ul variants={stagger(0.07)} className="mt-4 space-y-2.5 text-[15px] leading-relaxed">
                    {job.highlights.map((item, i) => (
                      <motion.li
                        key={i}
                        variants={{
                          hidden: { opacity: 0, x: -16 },
                          show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
                        }}
                        className="text-ink-400"
                      >
                        <strong className="font-semibold text-ink-50">{rx(item.title)}:</strong> {rx(item.text)}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {job.stack.map((tech) => (
                      <span
                        key={tech.name}
                        className="flex items-center gap-1.5 text-xs pl-1 pr-2.5 py-1 rounded-[3px] border border-ink-800 bg-ink-900 text-ink-300"
                      >
                        {tech.img && (
                          <img src={tech.img} alt="" className="w-5 h-5 p-0.5 rounded-[2px] bg-white object-contain" />
                        )}
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* Columna lateral */}
            <motion.aside variants={reveal} className="flex flex-col gap-8">
              <div>
                <SideTitle>{r("Educación", "Education")}</SideTitle>
                <div className="flex flex-col gap-2.5">
                  {education.map((ed) => (
                    <div
                      key={tx(ed.school)}
                      className={`flex gap-3 p-4 rounded-[3px] border bg-ink-900/40 ${
                        ed.selfTaught ? "border-accent-400/40" : "border-ink-800"
                      }`}
                    >
                      {ed.logo ? (
                        <img src={ed.logo} alt="" className="w-7 h-7 mt-0.5 shrink-0 rounded-[2px] bg-white object-contain p-0.5" />
                      ) : (
                        <span className="w-7 h-7 mt-0.5 shrink-0 flex items-center justify-center rounded-[2px] bg-accent-400/15 text-accent-400">
                          <TbCode className="text-base" strokeWidth={1.75} />
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-ink-50">{rx(ed.school)}</p>
                        <p className="mt-0.5 text-sm text-ink-300">{rx(ed.detail)}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{rx(ed.note)}</p>
                        {ed.progress && <LevelProgress {...ed.progress} />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <SideTitle>{r("Idiomas", "Languages")}</SideTitle>
                <div className="grid grid-cols-2 gap-2.5">
                  {languages.map((language) => (
                    <div
                      key={tx(language.name)}
                      className="flex items-center gap-2.5 px-3.5 py-3 rounded-[3px] border border-ink-800 bg-ink-900/40"
                    >
                      <TbLanguage className="text-lg text-accent-400 shrink-0" strokeWidth={1.5} />
                      <span className="text-sm font-medium text-ink-50">{rx(language.name)}</span>
                      <span className="ml-auto text-xs text-ink-400">{rx(language.level)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default Profile;
