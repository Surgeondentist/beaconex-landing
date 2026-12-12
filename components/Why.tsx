import { siteConfig } from "@/lib/site";
import styles from "./Why.module.css";

export default function Why() {
  const { whyIntro, whyPoints, about, locationLine } = siteConfig;

  return (
    <section id="nosotros" className={styles.panel}>
      <div className={styles.grid}>
        <div>
          <p className={styles.label}>{whyIntro.label}</p>
          <h2 className={styles.title}>{whyIntro.title}</h2>
          <p className={styles.sub}>{whyIntro.sub}</p>
          <ul className={styles.points}>
            {whyPoints.map((point) => (
              <li key={point.title} className={styles.point}>
                <div>
                  <p className={styles.pointEyebrow}>{point.title}</p>
                  <h3 className={styles.pointTitle}>{point.highlight}</h3>
                  <p className={styles.pointBody}>{point.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className={styles.aside} aria-label="Sobre Beaconex">
          <h3 className={styles.panelTitle}>{about.title}</h3>
          <p className={styles.panelSub}>{about.body}</p>
          <p className={styles.panelDetail}>{about.detail}</p>
          <p className={styles.location}>{locationLine}</p>
        </aside>
      </div>
    </section>
  );
}
