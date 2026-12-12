import { AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import TabNav from "./components/TabNav";
import RelaxSound from "./components/RelaxSound";
import More from "./pages/More";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import XHeader from "./components/XHeader";
import AsciiDog from "./components/AsciiDog";

function App() {
  const location = useLocation();
  const spotlightRef = useRef(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="h-screen relative text-ink-50">
      <XHeader />
      <TabNav />
      <RelaxSound />
      {location.pathname === "/" && <AsciiDog className="text-ink-50/70" />}
      <div className="h-screen bg-ink-950 flex justify-center relative">
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className={`spotlight ${location.pathname === "/" ? "opacity-100" : "opacity-0"}`}
        />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.key}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/more" element={<More />} />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
