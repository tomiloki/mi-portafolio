"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export type Shot = { src: string; label: string };

type Props = {
  title: string;
  shots: Shot[];
  /** Tamaño de las capturas en píxeles; todas las de un proyecto miden lo mismo. */
  width: number;
  height: number;
};

export function ProjectGallery({ title, shots, width, height }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Al cambiar de captura, la pastilla activa queda a la vista aunque el menú no quepa en pantalla.
  useEffect(() => {
    if (!open) return;
    const tabs = dialogRef.current?.querySelector<HTMLElement>(".lightbox-tabs");
    const tab = tabs?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!tabs || !tab) return;
    const bar = tabs.getBoundingClientRect();
    const pill = tab.getBoundingClientRect();
    tabs.scrollTo({
      left: tabs.scrollLeft + (pill.left - bar.left) - (bar.width - pill.width) / 2,
      behavior: "smooth",
    });
  }, [active, open]);

  const show = (index: number) => setActive((index + shots.length) % shots.length);
  const step = (delta: number) => setActive((current) => (current + delta + shots.length) % shots.length);

  return (
    <>
      <button
        type="button"
        className="project-media project-cover"
        onClick={() => {
          setActive(0);
          setOpen(true);
        }}
        aria-label={`Ver capturas de ${title}`}
      >
        <Image src={shots[0].src} alt="" width={width} height={height} sizes="(max-width: 760px) 100vw, 420px" />
        <span className="project-cover-hint">
          <Images aria-hidden="true" />
          {shots.length} capturas
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`Capturas de ${title}`}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as HTMLElement).classList.contains("lightbox-stage")) {
            setOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="lightbox-bar">
          <nav className="lightbox-tabs" aria-label={`Secciones de ${title}`}>
            {shots.map((shot, index) => (
              <button
                key={shot.src}
                type="button"
                aria-current={index === active ? "true" : undefined}
                onClick={() => show(index)}
              >
                {shot.label}
              </button>
            ))}
          </nav>
          <button type="button" className="lightbox-close" onClick={() => setOpen(false)} aria-label="Cerrar">
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox-stage" style={{ "--shot-ratio": width / height } as CSSProperties}>
          {open ? (
            <Image
              key={shots[active].src}
              src={shots[active].src}
              alt={`${title}: ${shots[active].label}`}
              width={width}
              height={height}
              sizes="100vw"
            />
          ) : null}
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--prev"
            onClick={() => step(-1)}
            aria-label="Captura anterior"
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--next"
            onClick={() => step(1)}
            aria-label="Captura siguiente"
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}
