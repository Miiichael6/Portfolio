import React from "react";
import { motion } from "framer-motion";
import { TbBrandGithub, TbBrandLinkedin, TbBrandWhatsapp, TbPhone } from "react-icons/tb";
import { useLang } from "../i18n";

const EMAIL = "cdlsmichael.16@gmail.com";
const PHONE = "+51 980 918 875";
const PHONE_RAW = "51980918875";

const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/michael-canales-665235236/",
    Icon: TbBrandLinkedin,
  },
  { label: "GitHub", href: "https://github.com/Miiichael6", Icon: TbBrandGithub },
  { label: "WhatsApp", href: `https://wa.me/${PHONE_RAW}`, Icon: TbBrandWhatsapp },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const Contact = () => {
  const { r, t } = useLang();

  // Abre Gmail en otra pestaña con un correo nuevo ya dirigido a mí
  const gmailUrl =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(EMAIL)}` +
    `&su=${encodeURIComponent(t("Hola Michael, tengo una propuesta", "Hi Michael, I have a proposal"))}` +
    `&body=${encodeURIComponent(t("Hola Michael,\n\nTe escribo porque ", "Hi Michael,\n\nI'm reaching out because "))}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: "-100vh" }}
      animate={{ opacity: 1, y: "0vh" }}
      exit={{ opacity: 0, y: "110vh" }}
      transition={{ duration: 0.4 }}
      className="relative w-full min-h-screen overflow-auto flex items-center"
    >
      {/* Luz suave desde arriba */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_30%_0%,rgb(var(--accent-400)/0.10),transparent_70%)]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative w-full max-w-3xl mx-auto px-6 sm:px-12 pt-24 pb-24 sm:pb-44"
      >
        <motion.p variants={item} className="font-display italic text-xl sm:text-2xl text-accent-400">
          {r("¡y eso es todo, amigos!", "and that's all folks!")}
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 text-5xl sm:text-6xl leading-[1.05] tracking-tight text-ink-50"
        >
          {r("Construyamos", "Let's build")}
          <br />
          {r("algo ", "something ")}
          <em>{r("bueno", "good")}</em>
        </motion.h1>

        <motion.p variants={item} className="mt-6 text-ink-300 sm:text-lg">
          {r(
            "Abierto a proyectos full stack y nuevas oportunidades.",
            "Open to full stack projects and new opportunities."
          )}
        </motion.p>

        {/* Línea que se desvanece hacia la derecha */}
        <motion.div
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            show: { scaleX: 1, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
          }}
          className="mt-14 h-px w-full max-w-md origin-left bg-gradient-to-r from-ink-200 via-ink-500/60 to-transparent"
        />

        <motion.div variants={item} className="mt-14 flex flex-col items-start gap-4">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noreferrer"
            title={t("Escribirme por Gmail", "Email me via Gmail")}
            className="group relative text-2xl sm:text-3xl text-ink-50 hover:text-accent-300 transition-colors break-all"
          >
            {EMAIL}
            <span className="absolute left-0 -bottom-1 h-px w-full bg-ink-50/70 group-hover:bg-accent-300 transition-colors" />
          </a>
          <a
            href={`tel:+${PHONE_RAW}`}
            className="inline-flex items-center gap-2 text-lg text-ink-300 hover:text-ink-50 transition-colors tabular-nums"
          >
            <TbPhone className="text-xl" strokeWidth={1.5} />
            {PHONE}
          </a>
        </motion.div>

        <motion.ul variants={item} className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
          {links.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 text-ink-400 hover:text-ink-50 transition-colors"
              >
                <Icon
                  className="text-[26px] transition-transform group-hover:-translate-y-0.5 group-hover:text-accent-400"
                  strokeWidth={1.5}
                />
                <span className="text-sm">{label}</span>
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </motion.div>
  );
};

export default Contact;
