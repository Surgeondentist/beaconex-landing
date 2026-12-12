import { siteConfig } from "@/lib/site";
import styles from "./Glance.module.css";

export default function Glance() {
  return (
    <section className={styles.panel} aria-label="De un vistazo">
      <ul className={styles.grid}>
        {siteConfig.glance.map((item) => (
          <li key={item.label}>
            <a href={item.href} className={styles.item}>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.value}>{item.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
