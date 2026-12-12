import React from "react";
import { motion } from "framer-motion";
// import peru from "../imgs/peru_flag.png";
import styles from "../styles/Profile.module.css";
import ProyectCard from "../components/ProyectCard";
import proyectos from "../javascript/projects.js";
import experiencia from "../javascript/experience.js";
import { AiFillGithub } from "react-icons/ai";
import { TbArrowDown } from "react-icons/tb";
import IntroStatement from "../components/IntroStatement";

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

const destacados = proyectos.filter((p) => p.featured);
const anteriores = proyectos.filter((p) => !p.featured);

const Profile = () => {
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
      className={`relative w-full overflow-auto ${styles.scrollbar} overflow-x-hidden`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-24 sm:pt-6 pb-32">
        <section className="min-h-[calc(100svh-6rem)] flex flex-col justify-center pb-16">
          <h1 className="sr-only">¿Quién soy?</h1>
          <Eyebrow>¿Quién soy?</Eyebrow>
          <IntroStatement />
          <motion.a
            href="#experiencia"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("experiencia")?.scrollIntoView({ behavior: "smooth" });
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="group mt-10 self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-ink-700 font-mono text-xs uppercase tracking-[0.2em] text-ink-400 hover:text-ink-50 hover:border-ink-500 transition-colors"
          >
            Ver experiencia
            <TbArrowDown className="text-base transition-transform group-hover:translate-y-0.5" />
          </motion.a>
        </section>

        <motion.section id="experiencia" className="scroll-mt-16" variants={stagger(0.12)} {...inView}>
          <motion.div variants={reveal}>
            <Eyebrow>01 — Trayectoria</Eyebrow>
            <h2 className="text-4xl md:text-5xl text-ink-50 mb-6">Experiencia</h2>
          </motion.div>
          <div className="flex flex-col gap-4">
            {experiencia.map((job, index) => (
              <motion.article
                key={index}
                variants={reveal}
                className="p-6 rounded-xl bg-ink-900 border border-ink-800"
              >
                <header className="flex flex-wrap items-start gap-4">
                  {job.logo && (
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-12 h-12 rounded-lg bg-white object-contain shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-2xl font-medium text-ink-50">{job.company}</h3>
                    <p className="text-accent-400 font-medium">{job.role}</p>
                  </div>
                  <span className="text-sm text-ink-400 tabular-nums">{job.period}</span>
                </header>
                <p className="mt-4 text-ink-200">{job.description}</p>
                <motion.ul
                  variants={stagger(0.07)}
                  {...inView}
                  className="list-disc ml-5 mt-3 space-y-1.5 text-ink-400 leading-relaxed"
                >
                  {job.highlights.map((item) => (
                    <motion.li
                      key={item}
                      variants={{
                        hidden: { opacity: 0, x: -16 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
                      }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div variants={stagger(0.05)} {...inView} className="flex flex-wrap gap-2 mt-5">
                  {job.stack.map((tech) => (
                    <motion.span
                      key={tech.name}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8 },
                        show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 400, damping: 22 } },
                      }}
                      className="flex items-center gap-2 text-xs pl-1 pr-3 py-1 rounded-full bg-ink-800 text-ink-200"
                    >
                      {tech.img ? (
                        <img
                          src={tech.img}
                          alt=""
                          className="w-6 h-6 p-0.5 rounded-full bg-white object-contain"
                        />
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-ink-700 flex items-center justify-center font-bold">
                          {tech.name[0]}
                        </span>
                      )}
                      {tech.name}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <section className="mt-32">
          <motion.div variants={reveal} {...inView}>
            <Eyebrow>02 — Lo que construyo</Eyebrow>
            <h2 className="text-4xl md:text-5xl text-ink-50 mb-6">Mis <em>proyectos</em></h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-4">
            {destacados.map((project) => (
              <motion.div
                key={project.title}
                variants={reveal}
                {...inView}
              >
              <ProyectCard
                key={project.title}
                title={project.title}
                photo={project.img}
                description={project.description}
                gitRepo={project.gitRepo}
                release={project.release}
                version={project.version}
                isIcon={project.isIcon}
                gallery={project.gallery}
              />
              </motion.div>
            ))}
          </div>

          <h3 className="mt-16 mb-3 font-mono text-xs uppercase tracking-[0.25em] text-ink-500">
            Proyectos anteriores
          </h3>
          <motion.ul
            variants={stagger(0.06)}
            {...inView}
            className="divide-y divide-ink-800 border-y border-ink-800"
          >
            {anteriores.map((project) => (
              <motion.li
                key={project.title}
                variants={reveal}
                className="flex items-baseline gap-4 py-3"
              >
                <span className="font-semibold text-ink-100 shrink-0">
                  {project.title}
                </span>
                <span className="hidden md:block text-sm text-ink-400 truncate">
                  {project.description}
                </span>
                <a
                  href={project.gitRepo}
                  target="_blank"
                  className="ml-auto shrink-0 text-ink-400 hover:text-accent-400"
                  aria-label={`Repositorio de ${project.title}`}
                >
                  <AiFillGithub className="text-xl" />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </section>
      </div>
    </motion.div>
  );
};

export default Profile;
