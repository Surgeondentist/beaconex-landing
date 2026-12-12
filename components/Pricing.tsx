import { siteConfig } from "@/lib/site";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const { pricingIntro, pricingSteps, prices, pricingNote, guarantee } =
    siteConfig;

  return (
    <section id="precios" className={styles.panel}>
      <header className={styles.head}>
        <p className={styles.label}>{pricingIntro.label}</p>
        <h2>{pricingIntro.title}</h2>
        <p className={styles.sub}>{pricingIntro.sub}</p>
      </header>

      <ol className={styles.steps}>
        {pricingSteps.map((step) => (
          <li key={step.num}>
            <span className={styles.stepNum}>{step.num}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.list}>
        {prices.map((item) => (
          <article key={item.id} className={styles.row}>
            <div className={styles.rowMain}>
              <h3>{item.name}</h3>
              <p className={styles.meta}>{item.meta}</p>
              <p className={styles.body}>{item.body}</p>
            </div>
            <p className={styles.price}>{item.price}</p>
          </article>
        ))}
      </div>

      <p className={styles.note}>{pricingNote}</p>

      <aside className={styles.guarantee}>
        <h3>{guarantee.title}</h3>
        <p>{guarantee.body}</p>
      </aside>
    </section>
  );
}
