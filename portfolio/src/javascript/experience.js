import cobraLogo from "../imgs/cobra_icon.png";
import ts from "../imgs/ts.png";
import react from "../imgs/react.png";
import redux from "../imgs/redux.png";
import node from "../imgs/node.png";
import mongo from "../imgs/mongo.png";
import docker from "../imgs/docker.png";
import claudeCode from "../imgs/claudecode_dog.jpg";
import lit from "../imgs/lit-element.png";

const experience = [
  {
    company: "Cobra Perú S.A.",
    logo: cobraLogo,
    role: "Desarrollador Full Stack",
    period: "Jul 2023 - Actualidad",
    description:
      "Desarrollador Full Stack de SIGO, ERP logístico multipaís (Perú, Chile, Colombia, España y Alemania).",
    highlights: [
      "Desarrollo funcionalidades de punta a punta con Lit Element, Redux, Node.js y MongoDB.",
      "Implemento reglas de negocio diferenciadas por país en cada despliegue, sobre un núcleo común del sistema.",
      "Diseño pipelines de agregación en MongoDB para reportes y consultas operativas.",
      "Mejoro la calidad del código con tipado en TypeScript y pruebas unitarias y de integración.",
      "Despliego y mantengo servicios con Docker Swarm.",
      "Impulsé la adopción de Claude Code en la empresa, aprobada para un equipo de 4 desarrolladores, y trabajo con desarrollo guiado por especificaciones apoyado en IA.",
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

export default experience;
