import React, { useEffect, useRef, useState } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import { useLang } from "../i18n";

const INTERVAL_MS = 3000;
const SWIPE_PX = 40;

// Capturas apiladas que pasan con un fundido cruzado.
// Automático: con mouse avanza mientras `active` es true (hover en la tarjeta);
// en táctil, mientras la galería está visible.
// Manual: flechas, puntos, deslizar con el dedo/mouse o teclas ← →.
// Al navegar a mano se detiene el avance automático.
const FadeGallery = ({ images, alt, active }) => {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState(false);
  const ref = useRef(null);
  const dragX = useRef(null);

  const total = images.length;
  const multiple = total > 1;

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

  const playing = !reducedMotion && multiple && !manual && (canHover ? active : visible);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), INTERVAL_MS);
    return () => clearInterval(id);
  }, [playing, total]);

  // Al salir del hover vuelve a la portada y reactiva el modo automático
  useEffect(() => {
    if (canHover && !active) {
      setIndex(0);
      setManual(false);
    }
  }, [active, canHover]);

  const goTo = (i) => {
    setManual(true);
    setIndex(((i % total) + total) % total);
  };
  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const onPointerDown = (e) => {
    dragX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    if (Math.abs(dx) < SWIPE_PX) return;
    dx < 0 ? next() : prev();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-9 h-9 rounded-none bg-ink-950/70 text-ink-50 backdrop-blur-sm ring-1 ring-white/10 transition hover:bg-accent-400 hover:text-ink-950 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400";
  const arrowVisibility = canHover ? "opacity-0 group-hover/gallery:opacity-100" : "opacity-100";

  return (
    <div
      ref={ref}
      role={multiple ? "region" : undefined}
      aria-roledescription={multiple ? "carousel" : undefined}
      aria-label={alt}
      tabIndex={multiple ? 0 : undefined}
      onKeyDown={multiple ? onKeyDown : undefined}
      onPointerDown={multiple ? onPointerDown : undefined}
      onPointerUp={multiple ? onPointerUp : undefined}
      onPointerCancel={() => (dragX.current = null)}
      className="group/gallery relative aspect-video overflow-hidden bg-ink-800 select-none touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-400"
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === index ? `${alt} (${i + 1}/${total})` : ""}
          aria-hidden={i === index ? undefined : true}
          loading="lazy"
          draggable={false}
          className={`absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-700 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {multiple && (
        <>
          <button
            type="button"
            onClick={prev}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label={t("Imagen anterior", "Previous image")}
            className={`${arrow} ${arrowVisibility} left-2.5`}
          >
            <TbChevronLeft className="text-lg" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={next}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label={t("Imagen siguiente", "Next image")}
            className={`${arrow} ${arrowVisibility} right-2.5`}
          >
            <TbChevronRight className="text-lg" strokeWidth={2} />
          </button>

          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 px-1.5 py-1 rounded-none bg-ink-950/60 backdrop-blur-sm">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => goTo(i)}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label={t(`Ver imagen ${i + 1}`, `Show image ${i + 1}`)}
                aria-current={i === index ? "true" : undefined}
                className="p-0.5 flex items-center"
              >
                <span
                  className={`block h-1.5 rounded-none transition-all duration-500 ${
                    i === index ? "w-4 bg-ink-50" : "w-1.5 bg-ink-50/40 hover:bg-ink-50/80"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default FadeGallery;
