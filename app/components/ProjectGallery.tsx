"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, RotateCw, X } from "lucide-react";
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
  const trackRef = useRef<HTMLDivElement>(null);
  // Captura a la que se pidió ir; sirve para que dos clics seguidos avancen dos capturas
  // aunque el desplazamiento anterior no haya terminado.
  const targetRef = useRef(0);
  const settleRef = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [rotated, setRotated] = useState(false);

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

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (index + shots.length) % shots.length;
    targetRef.current = next;
    setActive(next);
    track.scrollTo(
      rotated
        ? { top: next * track.clientHeight, behavior: "smooth" }
        : { left: next * track.clientWidth, behavior: "smooth" },
    );
  };

  // Girada, la fila pasa a ser vertical en la pantalla (horizontal para quien sostiene el
  // teléfono de lado); se mantiene la misma captura al cambiar.
  useEffect(() => {
    const track = trackRef.current;
    if (!open || !track) return;
    const index = targetRef.current;
    track.scrollTo(
      rotated ? { top: index * track.clientHeight, left: 0 } : { left: index * track.clientWidth, top: 0 },
    );
  }, [rotated, open]);

  const step = (delta: number) => goTo(targetRef.current + delta);

  // Las capturas van en una fila con desplazamiento horizontal: en el celular se pasan
  // deslizando y el navegador siempre deja una centrada (scroll-snap).
  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth || !track.clientHeight) return;
    const index = rotated
      ? Math.round(track.scrollTop / track.clientHeight)
      : Math.round(track.scrollLeft / track.clientWidth);
    setActive(index);
    window.clearTimeout(settleRef.current);
    settleRef.current = window.setTimeout(() => {
      targetRef.current = index;
    }, 120);
  };

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="project-media project-cover"
        onClick={() => {
          targetRef.current = 0;
          setActive(0);
          setRotated(false);
          setOpen(true);
        }}
        aria-label={`Ver capturas de ${title}`}
      >
        <Image
          src={shots[0].src}
          alt=""
          width={width}
          height={height}
          sizes="(max-width: 760px) 100vw, 420px"
          quality={90}
        />
        <span className="project-cover-hint">
          <Images aria-hidden="true" />
          {shots.length} capturas
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`Capturas de ${title}`}
        onClose={close}
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.classList.contains("lightbox-slide")) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="lightbox-bar">
          <nav className="lightbox-tabs" aria-label={`Secciones de ${title}`}>
            {shots.map((shot, index) => (
              <button
                key={shot.src}
                type="button"
                aria-current={index === active ? "true" : undefined}
                onClick={() => goTo(index)}
              >
                {shot.label}
              </button>
            ))}
          </nav>
          <div className="lightbox-actions">
            <button
              type="button"
              className="lightbox-icon lightbox-rotate"
              onClick={() => setRotated((value) => !value)}
              aria-pressed={rotated}
              aria-label="Girar captura"
            >
              <RotateCw aria-hidden="true" />
            </button>
            <button type="button" className="lightbox-icon" onClick={close} aria-label="Cerrar">
              <X aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`lightbox-stage${rotated ? " is-rotated" : ""}`}
          style={{ "--shot-ratio": width / height } as CSSProperties}
        >
          <div className="lightbox-track" ref={trackRef} onScroll={onTrackScroll}>
            {open
              ? shots.map((shot, index) => (
                  <div className="lightbox-slide" key={shot.src} aria-hidden={index !== active}>
                    {/* Se sirve el archivo tal cual: al recomprimirlo, el texto de las capturas se ve borroso. */}
                    <Image
                      src={shot.src}
                      alt={`${title}: ${shot.label}`}
                      width={width}
                      height={height}
                      unoptimized
                      loading={Math.abs(index - active) <= 1 ? "eager" : "lazy"}
                    />
                  </div>
                ))
              : null}
          </div>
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
