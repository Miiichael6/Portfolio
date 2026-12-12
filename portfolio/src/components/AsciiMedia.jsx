import { useEffect, useRef } from "react";

// De "vacío" a "denso". Prueba otras: " .:-=+*#%@" o " .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"
const DEFAULT_RAMP = " .:tfw#@";

/**
 * Convierte una imagen o video a ASCII en tiempo real.
 * <AsciiMedia src={miVideo} type="video" cols={100} />
 * <AsciiMedia src={miImagen} type="image" cols={80} invert />
 */
export default function AsciiMedia({
  src,
  type = "image", // "image" | "video"
  cols = 100,
  ramp = DEFAULT_RAMP,
  invert = false, // true si el fondo de la página es claro
  contrast = 1.2,
  className = "",
}) {
  const preRef = useRef(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const chars = invert ? [...ramp].reverse().join("") : ramp;
    let raf = 0;
    let media;

    const render = (w, h) => {
      const rows = Math.round((h / w) * cols * 0.5); // 0.5 = corrección de aspecto del carácter
      canvas.width = cols;
      canvas.height = rows;
      ctx.drawImage(media, 0, 0, cols, rows);
      const { data } = ctx.getImageData(0, 0, cols, rows);
      let out = "";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          let lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          lum = Math.min(1, Math.max(0, (lum - 0.5) * contrast + 0.5));
          out += chars[Math.floor(lum * (chars.length - 1))];
        }
        out += "\n";
      }
      if (preRef.current) preRef.current.textContent = out;
    };

    if (type === "video") {
      media = document.createElement("video");
      Object.assign(media, { src, muted: true, loop: true, playsInline: true, crossOrigin: "anonymous" });
      const loop = () => {
        if (media.readyState >= 2) render(media.videoWidth, media.videoHeight);
        raf = requestAnimationFrame(loop);
      };
      media.play().then(loop).catch(loop);
    } else {
      media = new Image();
      media.crossOrigin = "anonymous";
      media.onload = () => render(media.naturalWidth, media.naturalHeight);
      media.src = src;
    }

    return () => {
      cancelAnimationFrame(raf);
      if (type === "video") media.pause();
    };
  }, [src, type, cols, ramp, invert, contrast]);

  return (
    <pre
      ref={preRef}
      className={className}
      style={{ fontFamily: "monospace", fontSize: "8px", lineHeight: "8px", letterSpacing: "0.5px", margin: 0 }}
    />
  );
}
