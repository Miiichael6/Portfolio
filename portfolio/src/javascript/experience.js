import cobraLogo from "../imgs/cobra_icon.png";
import ts from "../imgs/ts.png";
import react from "../imgs/react.png";
import redux from "../imgs/redux.png";
import node from "../imgs/node.png";
import mongo from "../imgs/mongo.png";
import docker from "../imgs/docker.png";
import claudeCode from "../imgs/claudecode_dog.jpg";
import lit from "../imgs/lit-element.png";
import tecsupLogo from "../imgs/tecsup.png";
import icpnaLogo from "../imgs/icpna.png";

// Textos bilingües: { es, en }
const experience = [
  {
    company: "Cobra Perú S.A.",
    logo: cobraLogo,
    role: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
    period: { es: "Jul 2023 – Actualidad", en: "Jul 2023 – Present" },
    current: true,
    subtitle: {
      es: "SIGO · ERP logístico multipaís (Perú, Chile, Colombia, España y Alemania)",
      en: "SIGO · Multi-country logistics ERP (Peru, Chile, Colombia, Spain and Germany)",
    },
    highlights: [
      {
        title: { es: "Desarrollo end-to-end", en: "End-to-end development" },
        text: {
          es: "Funcionalidades de punta a punta con Lit Element, Redux, Node.js y MongoDB.",
          en: "End-to-end features with Lit Element, Redux, Node.js and MongoDB.",
        },
      },
      {
        title: { es: "Reglas por país", en: "Per-country rules" },
        text: {
          es: "Reglas de negocio diferenciadas para cada despliegue, sobre un núcleo común del sistema.",
          en: "Business rules tailored to each deployment, built on a shared system core.",
        },
      },
      {
        title: { es: "Datos y reportes", en: "Data and reporting" },
        text: {
          es: "Pipelines de agregación en MongoDB para reportes y consultas operativas.",
          en: "MongoDB aggregation pipelines for reports and operational queries.",
        },
      },
      {
        title: { es: "Calidad de código", en: "Code quality" },
        text: {
          es: "Tipado con TypeScript y pruebas unitarias y de integración.",
          en: "TypeScript typing plus unit and integration tests.",
        },
      },
      {
        title: { es: "Infraestructura", en: "Infrastructure" },
        text: {
          es: "Despliegue y mantenimiento de servicios con Docker Swarm.",
          en: "Deploying and maintaining services with Docker Swarm.",
        },
      },
      {
        title: { es: "IA en el equipo", en: "AI in the team" },
        text: {
          es: "Impulsé la adopción de Claude Code en la empresa, aprobada para un equipo de 4 desarrolladores, y trabajo con desarrollo guiado por especificaciones apoyado en IA.",
          en: "Led the adoption of Claude Code at the company, approved for a team of 4 developers, and work with AI-assisted spec-driven development.",
        },
      },
    ],
    stack: [
      { name: "TypeScript", img: ts },
      { name: "React", img: react },
      { name: "Lit Element", img: lit },
      { name: "Redux", img: redux },
      { name: "Node.js", img: node },
      { name: "MongoDB", img: mongo },
      { name: "Docker Swarm", img: docker },
      { name: "Claude Code", img: claudeCode },
    ],
  },
];

// Orden: primero la formación autodidacta (la base, antes de TECSUP)
export const education = [
  {
    school: { es: "Formación personal", en: "Self-taught" },
    selfTaught: true,
    detail: {
      es: "Autodidacta en desarrollo de software desde 2021",
      en: "Self-taught software developer since 2021",
    },
    note: {
      es: "Cursos en Udemy de backend, bases de datos, Machine Learning y Data Science con Python.",
      en: "Udemy courses on backend, databases, Machine Learning and Data Science with Python.",
    },
  },
  {
    school: "TECSUP",
    logo: tecsupLogo,
    detail: { es: "Big Data y Ciencia de Datos", en: "Big Data and Data Science" },
    note: { es: "En curso", en: "In progress" },
    // Carrera de 6 ciclos: current = índice del último ciclo cursado
    progress: { levels: ["I", "II", "III", "IV", "V", "VI"], current: 2 },
  },
  {
    school: "ICPNA",
    logo: icpnaLogo,
    detail: { es: "Inglés, nivel Avanzado", en: "English, Advanced level" },
    note: { es: "En curso", en: "In progress" },
    // Progreso por niveles (MCER): current = índice del nivel actual
    progress: { levels: ["A1", "A2", "B1", "B2"], current: 3 },
  },
];

export const languages = [
  { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" } },
  { name: { es: "Inglés", en: "English" }, level: { es: "Nivel B2", en: "Level B2" } },
];

export default experience;
