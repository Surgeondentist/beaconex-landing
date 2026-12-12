"use client";

import { useEffect, useRef } from "react";
import { getWhatsAppHref, siteConfig } from "@/lib/site";
import { integrations } from "@/lib/calm";
import { Arrow } from "@/components/calm/Arrow";
import styles from "./Integrations.module.css";

function Mark({ id }: { id: string }) {
  switch (id) {
    case "shopify":
      return (
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <path fill="#eceaf4" d="M12 8l8 16H4zm16 0l8 16H20z" />
          <path fill="#eceaf4" opacity=".75" d="M26 28l8 8H18z" />
        </svg>
      );
    case "google":
      return (
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <path fill="none" stroke="#eceaf4" strokeWidth="4.5" strokeLinecap="round" d="M8 32c10-20 18-20 28 0" />
          <path fill="none" stroke="#eceaf4" strokeWidth="4.5" strokeLinecap="round" d="M14 26c7-12 12-12 20 0" />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <rect x="17" y="17" width="10" height="10" fill="#eceaf4" />
          <circle cx="12" cy="12" r="8" fill="#eceaf4" />
          <circle cx="32" cy="12" r="8" fill="#eceaf4" />
          <circle cx="12" cy="32" r="8" fill="#eceaf4" />
          <circle cx="32" cy="32" r="8" fill="#eceaf4" />
        </svg>
      );
    case "zapier":
      return (
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <path fill="#eceaf4" d="M6 36L22 6l16 30z" />
          <path fill="#0e1426" opacity=".7" d="M22 14l10 18H12z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <path fill="none" stroke="#eceaf4" strokeWidth="5" d="M22 4l15 8.5v17L22 38 7 29.5v-17z" />
          <circle cx="22" cy="22" r="5" fill="#eceaf4" />
        </svg>
      );
  }
}

export default function Integrations() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wa = getWhatsAppHref();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = trackRef.current;
    if (!track || reduced) return;

    let offset = 0;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      const u =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) ||
        window.innerWidth / 1440;
      offset += (90 * u * dt) / 1000;
      const one = track.scrollWidth / 4;
      if (offset >= one) offset -= one;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const cards = [...Array(4)].flatMap((_, clone) =>
    integrations.map((item) => (
      <div
        key={`${clone}-${item.id}`}
        className={styles.card}
        {...(clone === 0 ? {} : { "aria-hidden": true })}
      >
        <div className={styles.mark}>
          <Mark id={item.id} />
        </div>
        <span className={styles.name}>{item.name}</span>
      </div>
    ))
  );

  return (
    <section id="integraciones" className={styles.panel}>
      <div className={styles.head}>
        <h2>Integraciones</h2>
      </div>
      <div className={styles.hair} aria-hidden="true" />
      <p className={styles.copy}>
        Trabajamos con las herramientas que tu equipo ya usa — Shopify, Google, n8n, Zapier, AWS y
        más — para conectar datos, automatizar procesos y reducir fricción operativa.
      </p>
      <a
        className={styles.link}
        href={wa !== "#contacto" ? wa : "#contacto"}
        {...(wa !== "#contacto" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span className={styles.circle} aria-hidden="true">
          <Arrow stroke="#08080d" />
        </span>
        Hablar por WhatsApp
      </a>
      <div className={styles.marquee}>
        <div className={styles.track} ref={trackRef}>
          {cards}
        </div>
      </div>
      <p className={styles.srOnly}>{siteConfig.location}</p>
    </section>
  );
}
