import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "../i18n";
import LangToggle from "./LangToggle";
import ThemePicker from "./ThemePicker";
import Roll from "./Roll";
import {
  TbHome,
  TbUser,
  TbLayoutGrid,
  TbFolder,
  TbMail,
  TbBrandGithub,
  TbBrandLinkedin,
} from "react-icons/tb";

const tabs = [
  { to: "/", label: { es: "Inicio", en: "Home" }, Icon: TbHome },
  { to: "/profile", label: { es: "Perfil", en: "Profile" }, Icon: TbUser },
  { to: "/projects", label: { es: "Proyectos", en: "Projects" }, Icon: TbFolder },
  { to: "/more", label: { es: "Más", en: "Stack" }, Icon: TbLayoutGrid },
  { to: "/contact", label: { es: "Contacto", en: "Contact" }, Icon: TbMail },
];

const socials = [
  { href: "https://github.com/Miiichael6", label: "GitHub", Icon: TbBrandGithub },
  {
    href: "https://www.linkedin.com/in/michael-canales-665235236/",
    label: "LinkedIn",
    Icon: TbBrandLinkedin,
  },
];

const spring = { type: "spring", stiffness: 500, damping: 38 };

const group =
  "pointer-events-auto flex gap-1 p-1 rounded-[3px] bg-ink-700/80 backdrop-blur-md shadow-lg shadow-black/40 ring-1 ring-white/5";

const segment =
  "group relative flex items-center justify-center h-11 rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400";

// Etiqueta flotante que aparece sobre el botón al pasar el cursor.
const Tooltip = ({ children }) => (
  <span
    role="presentation"
    className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[2px] bg-ink-50 px-2 py-1 text-xs font-medium text-ink-950 opacity-0 shadow-md transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
  >
    {children}
  </span>
);

// Navegación inferior: la pestaña activa se expande y muestra dónde estás.
const TabNav = () => {
  const { pathname } = useLocation();
  const { t, tx } = useLang();

  return (
    <header className="hidden sm:flex fixed bottom-6 inset-x-0 z-50 justify-center gap-2 pointer-events-none">
      <nav aria-label={t("Principal", "Main")} className="pointer-events-auto">
        <ul className={group}>
          {tabs.map(({ to, label: labels, Icon }) => {
            const active = pathname === to;
            const label = tx(labels);
            return (
              <motion.li key={to} layout transition={spring}>
                <Link
                  to={to}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className={`${segment} ${
                    active
                      ? "px-5 text-ink-950"
                      : "w-14 text-ink-300 hover:text-ink-50 hover:bg-ink-600/60"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-[2px] bg-accent-400 shadow-[0_0_24px_-4px] shadow-accent-400/60"
                      transition={spring}
                    />
                  )}
                  <motion.span layout="position" className="relative flex items-center gap-2">
                    <Icon className="text-[22px] shrink-0" strokeWidth={1.5} />
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.span
                          key="label"
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -6, transition: { duration: 0.1 } }}
                          transition={{ delay: 0.08, duration: 0.2 }}
                          className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                        >
                          <Roll text={label} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.span>
                  {!active && <Tooltip>{label}</Tooltip>}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      <ul className={group}>
        {socials.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className={`${segment} w-12 text-ink-300 hover:text-ink-50 hover:bg-ink-600/60`}
            >
              <Icon className="text-[22px]" strokeWidth={1.5} />
              <Tooltip>{label}</Tooltip>
            </a>
          </li>
        ))}
      </ul>

      <div className={group}>
        <LangToggle />
        <ThemePicker />
      </div>
    </header>
  );
};

export default TabNav;
