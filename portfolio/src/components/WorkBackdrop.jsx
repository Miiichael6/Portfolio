import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Fondo decorativo: pantalla dividida con varias "personas" trabajando
// (código, chat de IA, un front ajustándose). Va desenfocado y con degradado.

const loop = (duration) => ({ duration, repeat: Infinity, ease: "easeInOut" });

// Colores de los cursores, como en un editor multijugador
const CURSOR = {
  sky: "#38bdf8",
  claude: "#d97757",
  green: "#34d399",
  pink: "#f472b6",
  amber: "#fbbf24",
};

const Cursor = ({ left, top, times, duration, still, color = "sky", name }) => (
  <motion.div
    className="absolute z-10 flex items-start"
    initial={{ left: left[0], top: top[0] }}
    animate={still ? undefined : { left, top, scale: left.map((_, i) => (i % 2 ? 0.85 : 1)) }}
    transition={{ ...loop(duration), times }}
  >
    <svg viewBox="0 0 24 24" className="h-5 w-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
      <path d="M4 2l16 9-7 2-3 7z" fill={CURSOR[color]} stroke="#07090f" strokeWidth="1.5" />
    </svg>
    {name && (
      <span
        className="mt-4 rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold text-ink-950"
        style={{ backgroundColor: CURSOR[color] }}
      >
        {name}
      </span>
    )}
  </motion.div>
);

const Window = ({ title, className = "", children }) => (
  <div className={`relative overflow-hidden rounded-xl border border-ink-700 bg-ink-900 ${className}`}>
    <div className="flex items-center gap-1.5 border-b border-ink-700 px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-ink-600" />
      <span className="h-2 w-2 rounded-full bg-ink-600" />
      <span className="h-2 w-2 rounded-full bg-ink-600" />
      <span className="ml-2 font-mono text-[10px] text-ink-500">{title}</span>
    </div>
    <div className="relative h-[calc(100%-29px)] p-4">{children}</div>
  </div>
);

const TOKEN = {
  k: "bg-pink-400", // palabras clave
  f: "bg-amber-300", // funciones
  s: "bg-emerald-400", // strings
  v: "bg-sky-300", // variables
  p: "bg-violet-400", // tipos
  n: "bg-orange-400", // números
  c: "bg-ink-600", // comentarios / llaves
};

// Cada línea: sangría y tokens [ancho en %, color]
const CODE_B = [
  [0, [[30, "c"]]],
  [0, [[16, "k"], [12, "v"], [20, "s"]]],
  [0, [[10, "k"], [18, "p"], [8, "c"]]],
  [1, [[24, "f"], [10, "k"], [14, "p"]]],
  [2, [[12, "v"], [30, "s"]]],
  [2, [[18, "k"], [8, "n"], [10, "v"]]],
  [1, [[8, "c"]]],
  [1, [[14, "k"], [22, "f"], [10, "p"]]],
  [2, [[20, "v"], [12, "s"], [6, "n"]]],
  [3, [[16, "k"], [24, "f"]]],
  [3, [[10, "v"], [18, "s"], [8, "c"]]],
  [2, [[8, "c"]]],
  [1, [[6, "c"]]],
  [0, [[6, "c"]]],
  [0, [[26, "c"]]],
  [0, [[12, "k"], [14, "f"], [10, "c"]]],
  [1, [[10, "k"], [22, "v"], [16, "s"]]],
  [1, [[18, "f"], [8, "n"], [12, "p"]]],
  [0, [[6, "c"]]],
  [0, [[10, "k"], [20, "p"], [12, "v"]]],
];

// Código que se desplaza hacia arriba en bucle, como alguien recorriendo un archivo
const Code = ({ lines, duration, still }) => (
  <div className="relative h-full overflow-hidden">
    <motion.div
      initial={{ y: "0%" }}
      animate={still ? undefined : { y: ["0%", "-50%"] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {[...lines, ...lines].map(([indent, tokens], i) => (
        <div key={i} className="flex items-center gap-2 pb-2" style={{ paddingLeft: `${indent * 8}%` }}>
          <span className="w-4 shrink-0 font-mono text-[9px] text-ink-600">{(i % lines.length) + 1}</span>
          <div className="flex flex-1 gap-1.5">
            {tokens.map(([w, t], j) => (
              <span key={j} className={`h-2 rounded-sm ${TOKEN[t]}`} style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  </div>
);

// Código real que se escribe letra por letra, como máquina de escribir.
// Cada línea es una lista de [texto, clase de color].
const TYPED = [
  [["import ", "text-pink-400"], ["express ", "text-sky-300"], ["from ", "text-pink-400"], ['"express"', "text-emerald-400"], [";", "text-ink-400"]],
  [],
  [["const ", "text-pink-400"], ["app ", "text-sky-300"], ["= ", "text-ink-400"], ["express", "text-amber-300"], ["();", "text-ink-400"]],
  [],
  [["app.", "text-sky-300"], ["get", "text-amber-300"], ["(", "text-ink-400"], ['"/api/stack"', "text-emerald-400"], [", ", "text-ink-400"], ["async ", "text-pink-400"], ["(req, res) => {", "text-ink-300"]],
  [["  const ", "text-pink-400"], ["tech ", "text-sky-300"], ["= ", "text-ink-400"], ["await ", "text-pink-400"], ["db.", "text-sky-300"], ["query", "text-amber-300"], ["(", "text-ink-400"]],
  [['    "SELECT * FROM stack"', "text-emerald-400"]],
  [["  );", "text-ink-400"]],
  [["  res.", "text-sky-300"], ["json", "text-amber-300"], ["({ ", "text-ink-400"], ["ok", "text-violet-400"], [": ", "text-ink-400"], ["true", "text-orange-400"], [", tech });", "text-ink-300"]],
  [["});", "text-ink-400"]],
  [],
  [["app.", "text-sky-300"], ["post", "text-amber-300"], ["(", "text-ink-400"], ['"/api/projects"', "text-emerald-400"], [", ", "text-ink-400"], ["auth", "text-amber-300"], [", ", "text-ink-400"], ["async ", "text-pink-400"], ["(req, res) => {", "text-ink-300"]],
  [["  const ", "text-pink-400"], ["{ name, repo } ", "text-sky-300"], ["= ", "text-ink-400"], ["req.body", "text-sky-300"], [";", "text-ink-400"]],
  [["  if ", "text-pink-400"], ["(!name) ", "text-ink-300"], ["return ", "text-pink-400"], ["res.", "text-sky-300"], ["status", "text-amber-300"], ["(", "text-ink-400"], ["400", "text-orange-400"], [");", "text-ink-400"]],
  [["  const ", "text-pink-400"], ["project ", "text-sky-300"], ["= ", "text-ink-400"], ["await ", "text-pink-400"], ["Project.", "text-violet-400"], ["create", "text-amber-300"], ["({ name, repo });", "text-ink-300"]],
  [["  res.", "text-sky-300"], ["status", "text-amber-300"], ["(", "text-ink-400"], ["201", "text-orange-400"], [").", "text-ink-400"], ["json", "text-amber-300"], ["(project);", "text-ink-300"]],
  [["});", "text-ink-400"]],
  [],
  [["app.", "text-sky-300"], ["listen", "text-amber-300"], ["(", "text-ink-400"], ["3000", "text-orange-400"], [", () => ", "text-ink-400"], ["console.", "text-sky-300"], ["log", "text-amber-300"], ["(", "text-ink-400"], ['"ready"', "text-emerald-400"], ["));", "text-ink-400"]],
];
const TYPED_TOTAL = TYPED.reduce((n, line) => n + line.reduce((m, [t]) => m + t.length, 0) + 1, 0);

const Typewriter = ({ still }) => {
  const [count, setCount] = useState(still ? TYPED_TOTAL : 0);

  useEffect(() => {
    if (still) return undefined;
    let n = 0;
    let timer;
    const tick = () => {
      n += 1;
      if (n > TYPED_TOTAL + 80) n = 0; // pausa con el código completo y vuelve a empezar
      setCount(Math.min(n, TYPED_TOTAL));
      // Ritmo irregular, como alguien tecleando
      timer = setTimeout(tick, 18 + Math.random() * 40);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [still]);

  let left = count;
  return (
    <pre className="font-mono text-[12px] leading-[1.6]">
      {TYPED.map((line, i) => {
        if (left <= 0) return null;
        const parts = [];
        line.forEach(([text, color], j) => {
          if (left <= 0) return;
          const shown = text.slice(0, left);
          left -= shown.length;
          parts.push(<span key={j} className={color}>{shown}</span>);
        });
        left -= 1; // salto de línea
        const typing = left <= 0;
        return (
          <div key={i} className="min-h-[1.6em]">
            {parts}
            {typing && <span className="typewriter-caret ml-px inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-sky-300" />}
          </div>
        );
      })}
    </pre>
  );
};

// Mensajes: lado ("me" | "ai") y anchos de cada renglón en %
const CHAT_A = [
  ["me", [60]],
  ["ai", [90, 80, 55]],
  ["me", [45]],
  ["ai", [85, 70]],
  ["me", [70, 30]],
  ["ai", [95, 88, 72, 40]],
  ["me", [50]],
  ["ai", [80, 60]],
];

const Bubble = ({ who, rows }) => {
  const me = who === "me";
  return (
    <div className={`flex pb-3 ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex flex-col gap-1.5 rounded-xl p-3 ${
          me ? "bg-[#d97757]/25" : "border border-[#d97757]/30 bg-ink-800"
        }`}
        style={{ width: me ? "55%" : "80%" }}
      >
        {!me && <span className="-mt-1 mb-0.5 font-mono text-sm leading-none text-[#d97757]">✻</span>}
        {rows.map((w, j) => (
          <span
            key={j}
            className={`h-1.5 rounded-sm ${me ? "bg-[#f0b9a3]" : j === 0 ? "bg-[#e89a7d]" : "bg-ink-300"}`}
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
    </div>
  );
};

// La conversación va duplicada y sube en bucle: al llegar a la mitad vuelve
// al inicio sin que se note el salto
const Chat = ({ messages, duration, still }) => (
  <div className="flex h-full flex-col">
    <div className="relative min-h-0 flex-1 overflow-hidden">
      <motion.div
        initial={{ y: "0%" }}
        animate={still ? undefined : { y: ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {[...messages, ...messages].map(([who, rows], i) => (
          <Bubble key={i} who={who} rows={rows} />
        ))}
      </motion.div>
    </div>
    <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#d97757]/50 bg-ink-800/70 p-2">
      <span className="font-mono text-[10px] text-[#d97757]">&gt;</span>
      <span className="h-1.5 w-1/2 rounded-sm bg-ink-500" />
      <span className="ml-auto h-4 w-4 rounded-md bg-[#d97757]" />
    </div>
  </div>
);

// Un layout que el cursor va redimensionando arrastrando el borde del sidebar
const SIDEBAR = ["28%", "28%", "46%", "46%", "34%", "34%", "28%"];
const FRONT_TIMES = [0, 0.12, 0.35, 0.5, 0.65, 0.8, 1];

// Filas y cajas: cada una crece y se encoge con su propio ritmo
const BOX_TIMES = [0, 0.25, 0.5, 0.75, 1];
const BOX_ROWS = [
  {
    grow: [1, 1.6, 1, 0.7, 1],
    boxes: [
      { color: "border-sky-400 bg-sky-400/20", grow: [1, 2, 2, 1, 1] },
      { color: "border-pink-400 bg-pink-400/20", grow: [1, 1, 0.5, 1.5, 1] },
    ],
  },
  {
    grow: [1, 0.7, 1.4, 1.2, 1],
    boxes: [
      { color: "border-amber-300 bg-amber-300/20", grow: [1, 0.6, 1, 2, 1] },
      { color: "border-emerald-400 bg-emerald-400/20", grow: [1, 1.5, 1, 0.6, 1] },
      { color: "border-violet-400 bg-violet-400/20", grow: [1, 1, 2, 1, 1] },
    ],
  },
];

const Front = ({ duration, still }) => (
  <div className="flex h-full flex-col gap-3">
    <div className="flex items-center gap-2">
      <span className="h-3 w-16 rounded-sm bg-accent-400/80" />
      <span className="ml-auto h-2 w-10 rounded-sm bg-ink-600" />
      <span className="h-2 w-10 rounded-sm bg-ink-600" />
    </div>
    <div className="relative flex flex-1 gap-3">
      <motion.div
        className="relative rounded-lg border border-dashed border-accent-400/70 bg-ink-800 p-3"
        initial={{ width: SIDEBAR[0] }}
        animate={still ? undefined : { width: SIDEBAR }}
        transition={{ ...loop(duration), times: FRONT_TIMES }}
      >
        <span className="absolute -right-1 top-1/2 h-3 w-2 -translate-y-1/2 rounded-sm bg-accent-400" />
        <div className="flex flex-col gap-2">
          <span className="h-1.5 w-3/4 rounded-sm bg-ink-500" />
          <span className="h-1.5 w-1/2 rounded-sm bg-ink-600" />
          <span className="h-1.5 w-2/3 rounded-sm bg-ink-600" />
        </div>
      </motion.div>
      <div className="flex flex-1 flex-col gap-3">
        {BOX_ROWS.map(({ grow, boxes }, r) => (
          <motion.div
            key={r}
            className="flex gap-3"
            initial={{ flexGrow: grow[0] }}
            animate={still ? undefined : { flexGrow: grow }}
            transition={{ ...loop(duration), times: BOX_TIMES }}
          >
            {boxes.map(({ color, grow: g }, i) => (
              <motion.div
                key={i}
                className={`rounded-lg border-2 border-dashed ${color}`}
                initial={{ flexGrow: g[0] }}
                animate={still ? undefined : { flexGrow: g }}
                transition={{ ...loop(duration), times: BOX_TIMES }}
              />
            ))}
          </motion.div>
        ))}
      </div>
      <Cursor
        still={still}
        duration={duration}
        times={FRONT_TIMES}
        left={["40%", "27%", "45%", "45%", "33%", "33%", "40%"]}
        top={["80%", "50%", "50%", "50%", "50%", "50%", "80%"]}
        color="green"
        name="ui"
      />
    </div>
  </div>
);

const WorkBackdrop = () => {
  const still = useReducedMotion();
  const D = 11;
  return (
    <div
      aria-hidden="true"
      className="work-backdrop pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="grid h-full w-full grid-cols-6 grid-rows-2 gap-4 p-4 opacity-75 blur-[2px]">
        <Window title="api/server.ts" className="col-span-2">
          <Typewriter still={still} />
          <Cursor still={still} duration={D + 4} times={[0, 0.5, 1]}
            left={["82%", "86%", "82%"]} top={["70%", "78%", "70%"]} color="sky" name="dev" />
        </Window>
        <Window title="✻ claude code" className="col-span-2">
          <Chat messages={CHAT_A} duration={9} still={still} />
        </Window>
        <Window title="localhost:5173" className="col-span-2">
          <Front duration={D - 2} still={still} />
        </Window>
        <Window title="components/Card.jsx" className="col-span-6">
          <Code lines={CODE_B} duration={D + 3} still={still} />
          <Cursor still={still} duration={D + 3} times={[0, 0.4, 0.7, 1]}
            left={["30%", "55%", "40%", "30%"]} top={["70%", "30%", "55%", "70%"]} color="pink" name="front" />
        </Window>
      </div>
    </div>
  );
};

export default WorkBackdrop;
