"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";
import styles from "./Faq.module.css";

export default function Faq() {
  const { faqIntro, faqs } = siteConfig;
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className={styles.panel}>
      <header className={styles.head}>
        <p className={styles.label}>{faqIntro.label}</p>
        <h2>{faqIntro.title}</h2>
      </header>

      <div className={styles.list}>
        {faqs.map((item, index) => {
          const isOpen = open === index;
          return (
            <div key={item.q} className={styles.item}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>{item.q}</span>
                <span className={styles.icon} aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen ? <p className={styles.answer}>{item.a}</p> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
