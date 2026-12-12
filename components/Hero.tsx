"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import {
  getScheduleHref,
  getWhatsAppHref,
  isExternalSchedule,
  siteConfig,
} from "@/lib/site";
import { HERO_POSTER, HERO_VIDEO } from "@/lib/calm";
import { BrandMark } from "@/components/BrandMark";
import { ShinyText } from "@/components/ShinyText";
import styles from "./Hero.module.css";

export default function Hero() {
  const { hero, navLinks } = siteConfig;
  const scheduleHref = getScheduleHref();
  const external = isExternalSchedule();
  const wa = getWhatsAppHref();
  const talkHref = wa !== "#contacto" ? wa : scheduleHref;
  const talkExternal = wa !== "#contacto" || external;
  const videoRef = useRef<HTMLVideoElement>(null);
  const menuId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    void v.play().catch(() => undefined);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media} aria-hidden="true">
        {HERO_VIDEO ? (
          <video
            ref={videoRef}
            className={styles.video}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            poster={HERO_POSTER || undefined}
            src={HERO_VIDEO}
          />
        ) : HERO_POSTER ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.video} src={HERO_POSTER} alt="" />
        ) : null}
        <div className={styles.scrim} />
      </div>

      <div className={styles.inner}>
        <header className={styles.header}>
          <a href="#inicio" className={styles.logo} aria-label="Beaconex, inicio">
            <span className={styles.logoRing} aria-hidden="true">
              <span className={styles.logoDot} />
            </span>
            <span className={styles.logoText}>Beaconex</span>
          </a>

          <nav className={styles.navPill} aria-label="Principal">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a
              className={styles.navCta}
              href={talkHref}
              {...(talkExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              Contacto
              <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </header>

        <div
          id={menuId}
          className={`${styles.mobile} ${open ? styles.mobileOpen : ""}`}
          hidden={!open}
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={talkHref} onClick={close}>
                {hero.primaryCta}
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.leads}>
          <p className={styles.leadLeft}>{hero.leadLeft}</p>
          <p className={styles.leadRight}>{hero.leadRight}</p>
        </div>

        <div className={styles.center}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line1}>{hero.titleLine1}</span>
            <ShinyText className={styles.line2}>{hero.titleLine2}</ShinyText>
          </h1>

          <a
            className={styles.cta}
            href={talkHref}
            {...(talkExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {hero.primaryCta}
            <ArrowRight className={styles.ctaIcon} size={18} strokeWidth={2.4} />
          </a>

          <a className={styles.secondary} href="#diagnostico">
            {hero.secondaryCta}
          </a>
        </div>

        <div className={styles.brandHint} aria-hidden="true">
          <BrandMark size={28} />
        </div>
      </div>
    </section>
  );
}
