import fyt from "../imgs/findYourTeacher.png";
import countriesApp from "../imgs/countriesApp.png";
import amazingProjects from "../imgs/amazing.png";
import bad_jokes_app from "../imgs/bad_jokes_app.png";
import sharkdb from "../imgs/sharkdb.png";
import rebeccaWrites from "../imgs/rebecca_writes.png";
import courseTracker from "../imgs/course_tracker.png";
import podologyApp from "../imgs/podology_app.png";
import sdbArbol from "../imgs/sharkdb/01-resultados-arbol.webp";
import sdbDividida from "../imgs/sharkdb/02-pantalla-dividida.webp";
import sdbSync from "../imgs/sharkdb/03-sincronizar.webp";
import sdbTemas from "../imgs/sharkdb/04-temas.webp";
import sdbConexiones from "../imgs/sharkdb/05-conexiones.webp";
import sdbPaleta from "../imgs/sharkdb/06-paleta.webp";
import sdbOperaciones from "../imgs/sharkdb/07-operaciones.webp";
import rwInicio from "../imgs/rebecca_writes/01-inicio.webp";
import rwSubtitulos from "../imgs/rebecca_writes/02-subtitulos.webp";
import rwModelo from "../imgs/rebecca_writes/03-modelo.webp";
import rwCola from "../imgs/rebecca_writes/04-cola.webp";
import rwConfig from "../imgs/rebecca_writes/05-configuracion.webp";
import rwAcerca from "../imgs/rebecca_writes/06-acerca-de.webp";
import ctInicio from "../imgs/course_tracker/01-inicio.webp";
import ctCursos from "../imgs/course_tracker/02-cursos.webp";
import ctReproductor from "../imgs/course_tracker/03-reproductor.webp";
import ctMapa from "../imgs/course_tracker/04-mapa-estudio.webp";

const projects = [
  {
    img: sharkdb,
    isIcon: true,
    title: "SharkDB",
    featured: true,
    gallery: [sdbArbol, sdbDividida, sdbSync, sdbTemas, sdbConexiones, sdbPaleta, sdbOperaciones],
    description:
      "Cliente de escritorio para MongoDB con shell estilo mongosh, túneles SSH, backups y tareas programadas. Tauri 2 (Rust) + React.",
    descriptionEN:
      "Desktop MongoDB client: connection explorer, mongosh-style shell (own JavaScript engine), tree/table results, SSH tunnels, backup/restore and scheduled tasks. Built with Tauri 2 (Rust) + React + TypeScript.",
    gitRepo: "https://github.com/Miiichael6/sharkdb",
    release: "https://github.com/Miiichael6/sharkdb/releases/latest",
    version: "v0.1.10",
  },
  {
    img: rebeccaWrites,
    isIcon: true,
    title: "RebeccaWrites",
    featured: true,
    gallery: [rwInicio, rwSubtitulos, rwModelo, rwCola, rwConfig, rwAcerca],
    description:
      "App de escritorio para Windows que transcribe video y audio a texto 100% en local con whisper.cpp. Electron + React 19 + TypeScript.",
    descriptionEN:
      "Windows desktop app that transcribes video and audio to text 100% locally with whisper.cpp. Electron + React 19 + TypeScript.",
    gitRepo: "https://github.com/Miiichael6/rebeca_writes",
    release: "https://github.com/Miiichael6/rebeca_writes/releases/latest",
    version: "v1.9.1",
  },
  {
    img: courseTracker,
    isIcon: true,
    title: "Course Tracker",
    featured: true,
    gallery: [ctInicio, ctCursos, ctReproductor, ctMapa],
    description:
      "Convierte una carpeta de cursos descargados en una experiencia tipo Udemy: temario, reproductor, progreso y notas. Tauri 2 + React 19.",
    descriptionEN:
      "Desktop app to study downloaded courses with a Udemy-like experience: turns a folder into a course with syllabus, player (video, audio, PDF, Markdown), progress, timestamped notes, noise suppression and daily goals. Tauri 2 (Rust) + React 19 + TypeScript.",
    gitRepo: "https://github.com/Miiichael6/course-tracker",
  },
  {
    img: podologyApp,
    isIcon: true,
    title: "PodologyApp",
    featured: true,
    description:
      "App Android para un consultorio de podología (cliente): pacientes, citas, cobros e inventario, 100% offline con SQLite. Expo + TypeScript.",
    descriptionEN:
      "Android app for a podiatry clinic (client project): patients, appointments, sessions with photos, payments, inventory, expenses and reports. Works offline with local SQLite. Expo + Expo Router + TypeScript.",
  },
  {
    img: fyt,
    title: "Find-Your-Teacher",
    description:
      "aplicacion que permite conectar a alumnos con un profesor particular, reservarlo, calificarlo, etc...",
    descriptionEN:
      "Application that allows students to connect with a private teacher, book it, talk to it, rate it, etc...",
    link: "https://youtu.be/PblFXtmDjss",
    gitRepo: "https://github.com/FedeU18/PF-client",
  },
  {
    img: countriesApp,
    title: "DabestCountriesApp",
    description:
      "aplicacion de paises que permite filtrarlos crear actividades eliminarlos, ordenarlos...",
    descriptionEN:
      "Country application that allows you to filter them, create activities, delete them, order them, etc...",
    link: "https://youtu.be/rFH44y1M5Zc",
    gitRepo: "https://github.com/Miiichael6/My-Proyecto-Countries",
  },
  {
    img: amazingProjects,
    title: "Amazing Proyects",
    description:
      "Administrador, creador de proyectos con autenticacion, agregar colaboradores, completar tareas, buscarlos, etc...",
    descriptionEN:
      "Administrator, creator of projects with authentication, add collaborators, complete tasks, search for them, etc...",
    link: "https://youtu.be/S7n1QsrAHQk",
    gitRepo: "https://github.com/Miiichael6/administrador-de-proyectos",
  },
  {
    img: bad_jokes_app,
    title: "BadJokes_app",
    description:
      "Una app muy simple de chistes que va pedida desde una api",
    descriptionEN:
      "An app very simple about some bad jokes making a request to an api",
    link: "badjokes-eosin.vercel.app",
    gitRepo: "https://github.com/Miiichael6/BadJokesApp",
  }
];

export default projects;
