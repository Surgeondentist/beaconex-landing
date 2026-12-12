import { getWhatsAppHref, siteConfig } from "@/lib/site";
import { Arrow } from "@/components/calm/Arrow";
import styles from "./StartWays.module.css";

export default function StartWays() {
  const { startWaysIntro, startWays, careNote } = siteConfig;
  const wa = getWhatsAppHref();

  return (
    <section id="diagnostico" className={styles.panel}>
      <header className={styles.head}>
        <p className={styles.label}>{startWaysIntro.label}</p>
        <h2>{startWaysIntro.title}</h2>
        <p className={styles.sub}>{startWaysIntro.sub}</p>
      </header>

      <div className={styles.grid}>
        {startWays.map((way) => {
          const href =
            way.id === "llamada" && wa !== "#contacto" ? wa : way.href;
          const external = href.startsWith("http");
          return (
            <article
              key={way.id}
              className={`${styles.card} ${way.featured ? styles.featured : ""}`}
            >
              <p className={styles.eyebrow}>{way.eyebrow}</p>
              <h3>{way.title}</h3>
              <p className={styles.meta}>{way.meta}</p>
              <p className={styles.body}>{way.body}</p>
              <p className={styles.detail}>{way.detail}</p>
              <a
                className={styles.cta}
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className={styles.circle} aria-hidden="true">
                  <Arrow stroke="#fff" />
                </span>
                {way.cta}
              </a>
            </article>
          );
        })}
      </div>

      <p className={styles.care}>{careNote}</p>
    </section>
  );
}
