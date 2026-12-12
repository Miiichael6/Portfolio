import React, { useEffect, useRef, useState } from "react";

const INTERVAL_MS = 3000;

// Capturas apiladas que pasan con un fundido cruzado.
// Con mouse: avanza solo mientras `active` es true (hover en la tarjeta).
// En pantallas táctiles (sin hover): avanza mientras la galería está visible.
// Con "reducir movimiento" activado se queda en la primera imagen.
const FadeGallery = ({ images, alt, active }) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  const canHover =
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sin hover: usar la visibilidad en pantalla como disparador
  useEffect(() => {
    if (canHover || !ref.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.6,
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [canHover]);

  const playing = !reducedMotion && images.length > 1 && (canHover ? active : visible);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [playing, images.length]);

  // Al salir del hover vuelve a la portada
  useEffect(() => {
    if (canHover && !active) setIndex(0);
  }, [active, canHover]);

  return (
    <div ref={ref} className="relative aspect-video overflow-hidden bg-ink-800">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          aria-hidden={i === 0 ? undefined : true}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-700 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {images.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 px-2 py-1.5 rounded-full bg-ink-950/60 backdrop-blur-sm" aria-hidden="true">
          {images.map((src, i) => (
            <span
              key={src}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-4 bg-ink-50" : "w-1.5 bg-ink-50/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FadeGallery;
