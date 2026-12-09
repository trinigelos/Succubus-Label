"use client";

import { parseContentList, useSiteContent } from "@/lib/data/content";
import Link from "next/link";
import styles from "./Footer.module.css";

export function Footer() {
  const content = useSiteContent();

  return (
    <footer id="contatti" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={`${styles.col} ${styles.brandCol}`}>
            <span className={styles.logoMain}>SUCCUBUS</span>
            <span className={styles.logoSub}>LABEL</span>
            <span className={styles.claim}>{content["footer.brand_claim"]}</span>
          </div>
          <div className={styles.col}>
            <span className={styles.colTitle}>{content["footer.shop_title"]}</span>
            {parseContentList(content["footer.shop_links"], []).map((item, i) => (
              <Link key={i} href={item.url ?? "#"}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className={styles.col}>
            <span className={styles.colTitle}>{content["footer.help_title"]}</span>
            {parseContentList(content["footer.help_links"], []).map((item, i) => (
              <Link key={i} href={item.url ?? "#"}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className={styles.col}>
            <span className={styles.colTitle}>{content["footer.contacts_title"]}</span>
            {parseContentList(content["footer.contacts"], []).map((item, i) =>
              item.url ? (
                <a key={i} href={item.url}>
                  {item.text}
                </a>
              ) : (
                <span key={i}>{item.text}</span>
              )
            )}
          </div>
        </div>
        <p className={styles.legal}>{content["footer.copyright"]}</p>
        <p className={styles.legalLine}>{content["footer.legal_line"]}</p>
      </div>
    </footer>
  );
}
