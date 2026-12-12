import { siteConfig } from "@/lib/site";
import styles from "./Work.module.css";

export default function Work() {
  const { workIntro, workItems } = siteConfig;

  return (
    <section id="trabajo" className={styles.panel}>
      <header className={styles.head}>
        <p className={styles.label}>{workIntro.label}</p>
        <h2>{workIntro.title}</h2>
        <p className={styles.sub}>{workIntro.sub}</p>
      </header>

      <div className={styles.grid}>
        {workItems.map((item) => (
          <article key={item.id} className={styles.card}>
            <p className={styles.metric}>{item.metric}</p>
            <h3>{item.headline}</h3>
            <p className={styles.client}>{item.client}</p>
            <p className={styles.body}>{item.body}</p>
            <ul className={styles.points}>
              {item.points.map((point) => (
                <li key={point.label}>
                  <span>{point.label}</span>
                  <strong>{point.value}</strong>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
