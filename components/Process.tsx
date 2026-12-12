import { siteConfig } from "@/lib/site";
import styles from "./Process.module.css";

export default function Process() {
  const { processIntro, processSteps } = siteConfig;

  return (
    <section id="proceso" className={styles.panel}>
      <header className={styles.head}>
        <p className={styles.label}>{processIntro.label}</p>
        <h2>{processIntro.title}</h2>
        <p className={styles.sub}>{processIntro.sub}</p>
      </header>

      <ol className={styles.steps}>
        {processSteps.map((step) => (
          <li key={step.num} className={styles.step}>
            <span className={styles.num}>/{step.num}</span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.meta}>{step.meta}</p>
            <p className={styles.body}>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
