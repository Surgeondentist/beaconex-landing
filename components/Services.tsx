"use client";

import { useState, type CSSProperties } from "react";
import { getServiceFormHref, siteConfig } from "@/lib/site";
import { ICON_SHEET_STILL, serviceIconBgX } from "@/lib/calm";
import styles from "./Services.module.css";

/** Legacy Calm cards — kept for reuse; homepage uses StartWays instead. */
export default function Services() {
  const { services } = siteConfig;
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="servicios" className={styles.panel}>
      <div className={styles.head}>
        <h2>Qué arreglamos</h2>
      </div>
      <div className={styles.hair} aria-hidden="true" />
      <p className={styles.copy}>
        Diagnóstico priorizado, sitios rápidos y automatización e IA — cada uno a precio fijo,
        empezando por lo que más horas te devuelve.
      </p>
      <a className={styles.link} href="#proceso">
        <span className={styles.circle} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="#08080d" strokeWidth="2.4">
            <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        Ver proceso
      </a>

      <div className={styles.grid}>
        {services.map((service, index) => {
          const on = active === service.id;
          const href = getServiceFormHref(service.id);
          const title = service.titleLines.join(" ");
          const num = String(index + 1).padStart(2, "0");
          const bgX = serviceIconBgX[index] ?? "7.79%";
          const titleClass =
            service.titleLines.length > 1 ? `${styles.title} ${styles.title2}` : styles.title;

          return (
            <article
              key={service.id}
              className={`${styles.card} ${on ? styles.on : ""}`}
              tabIndex={0}
              onMouseEnter={() => setActive(service.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(service.id)}
              onBlur={() => setActive(null)}
            >
              <div className={`${styles.face} ${styles.base}`}>
                <div className={styles.tab}>
                  <span>/{num}</span>
                </div>
                <h3 className={titleClass}>
                  {service.titleLines.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </h3>
                <a className={styles.more} href={href}>
                  <span className={`${styles.ico} ${styles.icoLilac}`} aria-hidden="true" />
                  {service.cta}
                </a>
              </div>

              <div className={`${styles.face} ${styles.fill}`} aria-hidden={!on}>
                <div className={styles.tab}>
                  <span>/{num}</span>
                </div>
                <h3 className={titleClass}>
                  {service.titleLines.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </h3>
                <p className={styles.desc}>{service.summary}</p>
                <a className={styles.more} href={href} tabIndex={on ? 0 : -1}>
                  <span className={`${styles.ico} ${styles.icoButter}`} aria-hidden="true" />
                  {service.cta}
                </a>
              </div>

              <div
                className={styles.icon}
                style={
                  {
                    "--bg-x": bgX,
                    backgroundImage: `url('${ICON_SHEET_STILL}')`,
                  } as CSSProperties
                }
                aria-hidden="true"
                title={title}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}
