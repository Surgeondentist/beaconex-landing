import { siteConfig } from "@/lib/site";
import { BrandLockup } from "@/components/BrandMark";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a href="#inicio" className={styles.brand}>
          <BrandLockup size={30} />
        </a>
        <p className={styles.tagline}>{siteConfig.tagline}</p>
        <p className={styles.meta}>{siteConfig.locationLine}</p>
        <p>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
        <nav className={styles.links} aria-label="Pie">
          {siteConfig.navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#faq">Preguntas</a>
        </nav>
        <p className={styles.copy}>
          © {year} {siteConfig.legalName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
