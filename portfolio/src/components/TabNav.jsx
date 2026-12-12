import React from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  TbHome,
  TbUser,
  TbLayoutGrid,
  TbMail,
  TbBrandGithub,
  TbBrandLinkedin,
} from "react-icons/tb";

const tabs = [
  { to: "/", label: "Inicio", Icon: TbHome },
  { to: "/profile", label: "Perfil", Icon: TbUser },
  { to: "/more", label: "Más", Icon: TbLayoutGrid },
  { to: "/contact", label: "Contacto", Icon: TbMail },
];

const socials = [
  { href: "https://github.com/Miiichael6", label: "GitHub", Icon: TbBrandGithub },
  {
    href: "https://www.linkedin.com/in/michael-canales-665235236/",
    label: "LinkedIn",
    Icon: TbBrandLinkedin,
  },
];

const group =
  "pointer-events-auto flex p-1 rounded-[3px] bg-ink-700/80 backdrop-blur-md shadow-lg shadow-black/40";

const segment =
  "relative flex items-center justify-center h-11 rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400";

// Navegación inferior: bloques de íconos con un segmento activo que se desliza.
const TabNav = () => {
  const { pathname } = useLocation();

  return (
    <header className="hidden sm:flex fixed bottom-6 inset-x-0 z-50 justify-center gap-2 pointer-events-none">
      <nav aria-label="Principal" className="pointer-events-auto">
        <ul className={group}>
          {tabs.map(({ to, label, Icon }) => {
            const active = pathname === to;
            return (
              <li key={to}>
                <Link
                  to={to}
                  title={label}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className={`${segment} w-16 ${
                    active ? "text-ink-50" : "text-ink-300 hover:text-ink-50"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-[2px] bg-ink-900"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <Icon className="relative text-[22px]" strokeWidth={1.5} />
                </Link>
              </li>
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
              title={label}
              aria-label={label}
              className={`${segment} w-12 text-ink-300 hover:text-ink-50 hover:bg-ink-600/60`}
            >
              <Icon className="text-[22px]" strokeWidth={1.5} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default TabNav;
