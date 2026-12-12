import {
  getScheduleHref,
  getWhatsAppHref,
  isExternalSchedule,
  siteConfig,
} from "@/lib/site";
import { Arrow } from "@/components/calm/Arrow";
import styles from "./Banner.module.css";

export default function Banner() {
  const { banner } = siteConfig;
  const scheduleHref = getScheduleHref();
  const external = isExternalSchedule();
  const wa = getWhatsAppHref();
  const href = wa !== "#contacto" ? wa : scheduleHref;
  const isExternal = wa !== "#contacto" || external;

  return (
    <section className={styles.panel} aria-labelledby="banner-title">
      <h2 id="banner-title" className={styles.title}>
        <span>{banner.line1}</span>
        <span className={styles.accent}>{banner.line2}</span>
      </h2>
      <a
        className={styles.cta}
        href={href}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span className={styles.circle} aria-hidden="true">
          <Arrow stroke="#08080d" />
        </span>
        {banner.cta}
      </a>
    </section>
  );
}
