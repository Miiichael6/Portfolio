import React, { useState } from "react";
import { motion } from "framer-motion";
import javascript from "../imgs/javascript.png";
import ts from "../imgs/ts.png";
import react from "../imgs/react.png";
import redux from "../imgs/redux.png";
import lit from "../imgs/lit-element.png";
import tailwind from "../imgs/tailwind.png";
import html from "../imgs/html.png";
import css from "../imgs/css.png";
import bootstrap from "../imgs/bootstrap.png";
import fm from "../imgs/framer-motion.png";
import node from "../imgs/node.png";
import express from "../imgs/express.png";
import mongo from "../imgs/mongo.png";
import postgres from "../imgs/postgres.png";
import sequelize from "../imgs/sequelize.png";
import firebase from "../imgs/firebase.png";
import git from "../imgs/git.png";
import docker from "../imgs/docker.png";
import claudeCode from "../imgs/claudecode_dog.jpg";
import expo from "../imgs/expo.jpg";
import inversify from "../imgs/inversify.png";
import mysql from "../imgs/mysql.svg";
import typeorm from "../imgs/typeorm.svg";
import electron from "../imgs/electron.svg";
import tauri from "../imgs/tauri.svg";
import rust from "../imgs/rust.svg";
import python from "../imgs/python.svg";
import { useLang } from "../i18n";
import WorkBackdrop from "../components/WorkBackdrop";

const groups = [
  {
    id: "frontend",
    eyebrow: { es: "Frontend", en: "Frontend" },
    title: { es: "Interfaces web y móviles", en: "Web and mobile interfaces" },
    tags: "UI · Web · Mobile",
    items: [
      { name: "React", img: react },
      { name: "TypeScript", img: ts },
      { name: "JavaScript", img: javascript },
      { name: "React Native", img: expo, cover: true },
      { name: "Tailwind", img: tailwind },
      { name: "Redux Toolkit", img: redux },
      { name: "Lit Element", img: lit },
      { name: "Framer Motion", img: fm },
      { name: "HTML", img: html },
      { name: "CSS", img: css },
      { name: "Bootstrap", img: bootstrap },
    ],
  },
  {
    id: "backend",
    eyebrow: { es: "Backend y datos", en: "Backend and data" },
    title: { es: "APIs, servicios y bases de datos", en: "APIs, services and databases" },
    tags: "API · DB · ORM",
    items: [
      { name: "Node.js", img: node },
      { name: "PostgreSQL", img: postgres },
      { name: "MongoDB", img: mongo },
      { name: "Express", img: express },
      { name: "MySQL", img: mysql },
      { name: "TypeORM", img: typeorm },
      { name: "Firebase", img: firebase },
      { name: "InversifyJS", img: inversify },
      { name: "Sequelize", img: sequelize },
    ],
  },
  {
    id: "desktop",
    eyebrow: { es: "Escritorio y herramientas", en: "Desktop and tools" },
    title: { es: "Apps de escritorio, infraestructura e IA", en: "Desktop apps, infrastructure and AI" },
    tags: "Desktop · DevOps · AI",
    items: [
      { name: "Electron", img: electron },
      { name: "Tauri", img: tauri },
      { name: "Rust", img: rust },
      { name: "Docker", img: docker },
      { name: "Python", img: python },
      { name: "Git", img: git },
      { name: "Claude Code", img: claudeCode, cover: true },
    ],
  },
];

// Pequeñas variaciones fijas para que el abanico se vea "tirado a mano"
const JITTER = [2, -3, 1, -1, 3, -2, 0];
const MAX_TILES = 7;

const Tile = ({ name, img, cover, i, total, active, onHover }) => {
  const mid = (total - 1) / 2;
  const off = i - mid;
  const rot = off * 5 + JITTER[i % JITTER.length];
  const y = Math.abs(off) * 4 + (i % 2 ? 4 : 0);
  return (
    <div
      title={name}
      onMouseEnter={() => onHover(name)}
      onMouseLeave={() => onHover(null)}
      style={{ "--r": `${rot}deg`, "--y": `${y}px` }}
      className={`tech-tile ${active ? "is-active" : ""} relative z-10 -mx-1.5 w-12 h-12 sm:w-14 sm:h-14 shrink-0 overflow-hidden rounded-xl bg-ink-50 shadow-lg shadow-black/60 ring-1 ring-black/20`}
    >
      <img
        src={img}
        alt={name}
        className={`w-full h-full ${cover ? "object-cover" : "object-contain p-2"}`}
      />
    </div>
  );
};

const TechCard = ({ eyebrow, title, tags, items }) => {
  const { rx } = useLang();
  const tiles = items.slice(0, MAX_TILES);
  // Logo o etiqueta bajo el cursor: se resaltan ambos a la vez
  const [hovered, setHovered] = useState(null);
  return (
    <article className="tech-card grid gap-5 sm:grid-cols-[1fr_1.35fr] lg:grid-cols-1 lg:content-between h-full rounded-2xl border border-ink-800 bg-ink-900/40 p-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-ink-500 mb-2">
          {rx(eyebrow)}
        </p>
        <h2 className="text-2xl text-ink-50 leading-tight">{rx(title)}</h2>
      </div>

      {/* Carpeta: parte trasera, logos asomando y panel frontal de vidrio */}
      <div className="relative pt-14 sm:pt-16">
        <div className="absolute left-0 top-4 h-8 w-2/5 rounded-t-xl border border-b-0 border-ink-700/70 bg-ink-900" />
        <div className="absolute inset-x-0 top-8 bottom-0 rounded-xl rounded-tl-none border border-ink-700/70 bg-ink-900" />

        <div className="absolute inset-x-0 top-0 flex justify-center">
          {tiles.map((item, i) => (
            <Tile
              key={item.name}
              {...item}
              i={i}
              total={tiles.length}
              active={hovered === item.name}
              onHover={setHovered}
            />
          ))}
        </div>

        <div className="relative z-20 overflow-hidden rounded-xl border border-ink-700/70 bg-ink-800/60 p-4 backdrop-blur-md shadow-[0_-10px_30px_rgba(0,0,0,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 h-16 w-2/3 -translate-x-1/2 rounded-full bg-accent-400/20 blur-2xl"
          />
          <p className="relative font-mono text-xs uppercase tracking-widest text-ink-400 mb-3">
            {tags}
          </p>
          <ul className="relative flex flex-wrap gap-2">
            {items.map(({ name }) => (
              <li
                key={name}
                onMouseEnter={() => setHovered(name)}
                onMouseLeave={() => setHovered(null)}
                className={`rounded-full border px-3 py-1 font-mono text-xs transition duration-200 ${
                  hovered === name
                    ? "border-accent-400 bg-accent-400/15 text-accent-300 shadow-[0_0_14px] shadow-accent-400/40"
                    : "border-ink-700 bg-ink-900/60 text-ink-200"
                }`}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
};

const More = () => {
  const { r } = useLang();
  return (
    <motion.div
      initial={{ opacity: 0, y: "-100vh" }}
      animate={{ opacity: 1, y: "0vh" }}
      exit={{ opacity: 0, y: "110vh" }}
      transition={{ type: "spring", duration: 0.4 }}
      className="relative h-screen w-full overflow-y-auto"
    >
      <WorkBackdrop />
      <div className="relative mx-auto max-w-6xl min-h-full px-6 sm:px-10 pt-16 pb-24 sm:pb-28 flex flex-col justify-center gap-4">
        <div className="mb-2 max-w-3xl">
          <motion.h1
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="text-4xl sm:text-5xl mb-2 text-ink-50"
          >
            {r("Mis Tecnologías", "My Tech Stack")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="text-ink-300"
          >
            {r(
              "Desarrollo de punta a punta: interfaces web y móviles, APIs y bases de datos, y apps de escritorio. Especializado en JavaScript y TypeScript, con enfoque en arquitectura limpia y código mantenible.",
              "End-to-end development: web and mobile interfaces, APIs and databases, and desktop apps. Specialized in JavaScript and TypeScript, with a focus on clean architecture and maintainable code."
            )}
          </motion.p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
        {groups.map((group, i) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 + i * 0.12 }}
          >
            <TechCard {...group} />
          </motion.div>
        ))}
        </div>
      </div>
    </motion.div>
  );
};

export default More;
