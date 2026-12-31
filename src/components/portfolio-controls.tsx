"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";

export function Panel({
  label,
  trigger,
  children,
  className,
}: {
  label: string;
  trigger?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={className}
        onClick={() => dialog.current?.showModal()}
      >
        {trigger ?? label}
      </button>
      <dialog
        className="panel"
        aria-label={label}
        ref={dialog}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target as Element).closest("a")
          )
            dialog.current?.close();
        }}
      >
        <div className="panel-body">
          <button
            type="button"
            aria-label="Close"
            className="panel-close"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}

export function Carousel({
  slides,
  labels,
}: {
  slides: ReactNode[];
  labels: string[];
}) {
  const [active, setActive] = useState(0);
  const index = active < slides.length ? active : 0;
  if (!slides.length) return null;
  return (
    <section
      className="selection"
      aria-label="Selected projects"
      aria-roledescription="carousel"
    >
      <div className="wrap">
        <div className="section-bar">
          <h2>Selected projects</h2>
          <div className="pager">
            <span aria-live="polite">
              {index + 1} / {slides.length}
            </span>
            {labels.map((title, i) => (
              <button
                key={title}
                aria-pressed={index === i}
                aria-label={title}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
        <div className="slide" key={index}>
          {slides[index]}
        </div>
      </div>
    </section>
  );
}

// Keep the opening film out of subsequent client-side navigations.
let entered = false;
export function Intro({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(!entered);
  useEffect(() => {
    entered = true;
    if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches)
      setVisible(false);
  }, []);
  if (!visible) return null;
  return (
    <div
      className="intro"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setVisible(false);
      }}
    >
      <div className="intro-title" aria-hidden="true">
        <img src="/images/brands/elo-logo-dark.svg" alt="" />
      </div>
      <div className="montage" aria-hidden="true">
        {children}
      </div>
      <button onClick={() => setVisible(false)}>Skip intro</button>
    </div>
  );
}
