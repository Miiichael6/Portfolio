import React, { createContext, useContext, useEffect, useState } from "react";
import Roll from "./components/Roll";

// Idioma de la página: español o inglés. Se guarda en localStorage.
const LangContext = createContext(null);
const STORAGE_KEY = "lang";

const initialLang = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "es" || saved === "en") return saved;
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

/**
 * const { lang, setLang, t, tx } = useLang();
 * t("Hola", "Hello")        → texto según el idioma
 * tx({ es: "Hola", en: "Hello" }) → igual, para datos (también acepta un string simple)
 * r(...) / rx(...)          → igual que t / tx, pero animado como reloj mecánico al cambiar
 *                             de idioma. Úsalos para texto visible, no en atributos.
 */
export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  const t = (es, en) => (lang === "en" ? en : es);
  const tx = (value) => (value && typeof value === "object" ? value[lang] ?? value.es : value);
  const r = (es, en) => <Roll text={t(es, en)} />;
  const rx = (value) => <Roll text={tx(value)} />;
  return { lang, setLang, t, tx, r, rx };
}
