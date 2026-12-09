"use client";

import { parseContentList, useSiteContent } from "@/lib/data/content";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./MenuPanel.module.css";

export function MenuPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const firstOpen = useRef(open);
  const content = useSiteContent();
  const grandi = parseContentList(content["header.menu_grandi"], []);
  const categorie = parseContentList(content["header.menu_categorie"], []);
  const aiuto = parseContentList(content["header.menu_aiuto"], []);

  useEffect(() => {
    if (firstOpen.current) {
      firstOpen.current = false;
      return;
    }
    onClose();
    // Closes the panel on every client-side navigation (CAMBIOS §1).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    focusable?.[0]?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Chiudi il menu"
        className={styles.overlay}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        id="menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={styles.panel}
      >
        <nav className={styles.columns}>
          <div className={styles.column}>
            <span className={styles.columnTitle}>{content["header.menu_grandi_title"]}</span>
            {grandi.map((item, i) => (
              <Link key={i} href={item.url ?? "#"} className={styles.bigLink}>
                {item.label}
                {item.tag ? <span className={styles.tag}>{item.tag}</span> : null}
              </Link>
            ))}
          </div>
          <div className={styles.column}>
            <span className={styles.columnTitle}>{content["header.menu_categorie_title"]}</span>
            {categorie.map((item, i) => (
              <Link key={i} href={item.url ?? "#"} className={styles.link}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className={styles.column}>
            <span className={styles.columnTitle}>{content["header.menu_aiuto_title"]}</span>
            {aiuto.map((item, i) =>
              item.url?.startsWith("http") ? (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  {item.label}
                </a>
              ) : (
                <Link key={i} href={item.url ?? "#"} className={styles.link}>
                  {item.label}
                </Link>
              )
            )}
          </div>
        </nav>
        <button type="button" className={styles.closeBtn} onClick={onClose}>
          Chiudi ✕
        </button>
      </div>
    </>
  );
}
