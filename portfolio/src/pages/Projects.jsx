import React from "react";
import { motion } from "framer-motion";
import { AiFillGithub } from "react-icons/ai";
import styles from "../styles/Profile.module.css";
import ProyectCard from "../components/ProyectCard";
import Roll from "../components/Roll";
import proyectos from "../javascript/projects.js";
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

const destacados = proyectos.filter((p) => p.featured);
const anteriores = proyectos.filter((p) => !p.featured);

const Projects = () => {
  const { t, r, lang } = useLang();
  return (
    <motion.div
      initial={{ opacity: 0, y: "-100vh" }}
      animate={{ opacity: 1, y: "0vh" }}
      exit={{ opacity: 0, y: "110vh" }}
      transition={{ type: "spring", duration: 0.4 }}
      className={`relative w-full overflow-auto ${styles.scrollbar} overflow-x-hidden`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-24 pb-24 sm:pb-44">
        <section>
          <motion.div variants={reveal} initial="hidden" animate="show" className="mb-10 max-w-3xl">
            <Eyebrow>{r("Lo que construyo", "What I build")}</Eyebrow>
            <h1 className="text-4xl md:text-5xl text-ink-50">
              {r("Mis ", "My ")}
              <em>{r("proyectos", "projects")}</em>
            </h1>
            <p className="mt-4 text-ink-300 sm:text-lg">
              {r(
                "Apps de escritorio, móviles y web que diseño y desarrollo de punta a punta.",
                "Desktop, mobile and web apps I design and build end to end."
              )}
            </p>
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
                description={lang === "en" ? project.descriptionEN : project.description}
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
            {r("Proyectos anteriores", "Previous projects")}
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
                  <Roll text={lang === "en" ? project.descriptionEN : project.description} />
                </span>
                <a
                  href={project.gitRepo}
                  target="_blank"
                  className="ml-auto shrink-0 text-ink-400 hover:text-accent-400"
                  aria-label={t(`Repositorio de ${project.title}`, `${project.title} repository`)}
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

export default Projects;
