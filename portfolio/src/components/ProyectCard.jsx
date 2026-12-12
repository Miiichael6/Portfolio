import React, { useState } from "react";
import { AiFillGithub, AiOutlineDownload } from "react-icons/ai";
import FadeGallery from "./FadeGallery";
import { useLang } from "../i18n";
import Roll from "./Roll";

const ProyectCard = ({ photo, title, description, gitRepo, release, version, isIcon, gallery }) => {
  const [hovered, setHovered] = useState(false);
  const { t, r } = useLang();

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col overflow-hidden rounded-none bg-ink-900 border border-ink-800 hover:border-ink-600 transition-colors"
    >
      {gallery?.length ? (
        <FadeGallery images={gallery} alt={t(`Capturas de ${title}`, `${title} screenshots`)} active={hovered} />
      ) : (
        // Sin capturas todavía: el ícono de la app sobre un fondo suave
        <div className="aspect-video flex items-center justify-center bg-gradient-to-b from-ink-800 to-ink-900">
          <img
            src={photo}
            alt=""
            className={`w-20 h-20 rounded-none ${isIcon ? "object-contain" : "object-cover"}`}
          />
        </div>
      )}

      <div className="flex flex-col gap-1 p-5 flex-1">
        <div className="flex items-center gap-3">
          {gallery?.length > 0 && (
            <img
              src={photo}
              alt=""
              className={`w-8 h-8 shrink-0 rounded-none ${isIcon ? "object-contain" : "object-cover"}`}
            />
          )}
          <h2 className="text-2xl text-ink-50">{title}</h2>
          {version && (
            <span className="text-xs text-ink-500 tabular-nums">{version}</span>
          )}
        </div>
        <p className="text-sm text-ink-400 clamp-2"><Roll text={description} /></p>
        <div className="flex gap-4 pt-2 mt-auto">
          {gitRepo ? (
            <a
              className="text-sm text-ink-300 hover:text-accent-400 hover:underline"
              href={gitRepo}
              target="_blank"
            >
              <AiFillGithub className="inline text-base mr-1" />
              {r("repositorio", "repository")}
            </a>
          ) : (
            <span className="text-sm text-ink-500">{r("repositorio privado", "private repository")}</span>
          )}
          {release && (
            <a
              className="text-sm text-accent-400 hover:underline"
              href={release}
              target="_blank"
            >
              <AiOutlineDownload className="inline text-base mr-1" />
              {r("descargar", "download")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProyectCard;
