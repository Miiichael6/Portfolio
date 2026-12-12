import React from "react";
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
import reactNative from "../imgs/reactnative.svg";
import inversify from "../imgs/inversify.png";
import mysql from "../imgs/mysql.svg";
import typeorm from "../imgs/typeorm.svg";
import electron from "../imgs/electron.svg";
import tauri from "../imgs/tauri.svg";
import rust from "../imgs/rust.svg";
import python from "../imgs/python.svg";

const rows = [
  {
    label: "Frontend",
    reverse: false,
    items: [
      { name: "React", img: react },
      { name: "TypeScript", img: ts },
      { name: "JavaScript", img: javascript },
      { name: "Redux Toolkit", img: redux },
      { name: "Lit Element", img: lit },
      { name: "React Native", img: reactNative },
      { name: "Tailwind", img: tailwind },
      { name: "Framer Motion", img: fm },
      { name: "HTML", img: html },
      { name: "CSS", img: css },
      { name: "Bootstrap", img: bootstrap },
    ],
  },
  {
    label: "Backend y datos",
    reverse: true,
    items: [
      { name: "Node.js", img: node },
      { name: "Express", img: express },
      { name: "InversifyJS", img: inversify },
      { name: "MongoDB", img: mongo },
      { name: "PostgreSQL", img: postgres },
      { name: "MySQL", img: mysql },
      { name: "Sequelize", img: sequelize },
      { name: "TypeORM", img: typeorm },
      { name: "Firebase", img: firebase },
    ],
  },
  {
    label: "Escritorio y herramientas",
    reverse: false,
    items: [
      { name: "Electron", img: electron },
      { name: "Tauri", img: tauri },
      { name: "Rust", img: rust },
      { name: "Python", img: python },
      { name: "Docker", img: docker },
      { name: "Git", img: git },
      { name: "Claude Code", img: claudeCode },
    ],
  },
];

const Chip = ({ name, img }) => (
  <div className="flex shrink-0 items-center gap-3 rounded-full bg-ink-900 border border-ink-800 py-2 pl-2 pr-5">
    {img ? (
      <img
        src={img}
        alt=""
        className="w-9 h-9 sm:w-11 sm:h-11 p-1 rounded-full bg-white object-contain"
      />
    ) : (
      <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-ink-700 flex items-center justify-center font-bold text-ink-200">
        {name[0]}
      </span>
    )}
    <span className="text-sm sm:text-base whitespace-nowrap">{name}</span>
  </div>
);

const Ribbon = ({ label, items, reverse }) => (
  <div>
    <p className="text-xs uppercase tracking-widest text-ink-500 mb-2 px-6">
      {label}
    </p>
    <div className="marquee">
      {/* La lista se repite dos veces para que el bucle no tenga salto */}
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        {[...items, ...items].map((item, i) => (
          <Chip key={i} {...item} />
        ))}
      </div>
    </div>
  </div>
);

const More = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: "-100vh" }}
      animate={{ opacity: 1, y: "0vh" }}
      exit={{ opacity: 0, y: "110vh" }}
      transition={{ type: "spring", duration: 0.4 }}
      className="relative h-screen w-full flex flex-col justify-center gap-8 overflow-hidden"
    >
      <div className="px-6 sm:px-16 max-w-3xl">
        <motion.h1
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="text-4xl sm:text-5xl mb-3 text-ink-50"
        >
          Mis Tecnologías
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="text-ink-300 sm:text-lg"
        >
          Desarrollo de punta a punta: interfaces web y móviles, APIs y bases de
          datos, y apps de escritorio. Especializado en JavaScript y TypeScript,
          con enfoque en arquitectura limpia y código mantenible.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex flex-col gap-6"
      >
        {rows.map((row) => (
          <Ribbon key={row.label} {...row} />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default More;
