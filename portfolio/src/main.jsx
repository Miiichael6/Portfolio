import "@fontsource-variable/dm-sans";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/eb-garamond/wght-italic";
import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { LangProvider } from "./i18n";
import { BrowserRouter as Router } from "react-router-dom";
import { initClickSound } from "./javascript/clickSound";
import { initCustomCursor } from "./javascript/customCursor";
import { initTheme } from "./javascript/theme";

initTheme();
initClickSound();
initCustomCursor();

ReactDOM.createRoot(document.getElementById("root")).render(
  <LangProvider>
    <Router>
      <App />
    </Router>
  </LangProvider>
);
