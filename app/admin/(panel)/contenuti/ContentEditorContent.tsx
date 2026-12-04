"use client";

import { CONTENT_PAGES } from "@/lib/content-schema";
import {
  getSiteContent,
  resolveContentImage,
  saveSiteContent,
  uploadContentImage,
} from "@/lib/data/content";
import { useEffect, useState } from "react";
import styles from "./ContentEditor.module.css";

export function ContentEditorContent() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getSiteContent()
      .then((c) => {
        if (!cancelled) setValues(c);
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function setField(key: string, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function uploadImage(key: string, file: File) {
    setUploading(key);
    setError(null);
    try {
      const value = await uploadContentImage(file, key);
      setField(key, value);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Caricamento foto non riuscito.");
    } finally {
      setUploading(null);
    }
  }

  async function save() {
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      await saveSiteContent(values);
      setMessage("Salvato. Le modifiche sono già visibili sul sito.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Qualcosa è andato storto.");
    } finally {
      setSaving(false);
    }
  }

  if (!loaded) return null;

  return (
    <div>
      <div className={styles.topRow}>
        <div>
          <h1 className={styles.title}>Contenuti</h1>
          <p className={styles.hint}>
            Testi e foto delle pagine che vedono le clienti: home, footer e
            pagine di aiuto/legali. I nomi dei prodotti, filtri e pulsanti si
            modificano altrove.
          </p>
        </div>
        <button type="button" className={styles.saveBtn} disabled={saving} onClick={save}>
          {saving ? "…" : "Salva"}
        </button>
      </div>

      {message ? <p className={styles.savedBanner}>{message}</p> : null}
      {error ? <p className={styles.errorBanner}>{error}</p> : null}

      {CONTENT_PAGES.map((page) => (
        <section key={page.slug} className={styles.pageBlock}>
          <h2 className={styles.pageTitle}>{page.title}</h2>
          {page.sections.map((section) => (
            <div key={section.title} className={styles.section}>
              <h3 className={styles.sectionTitle}>{section.title}</h3>
              {section.fields.map((field) => (
                <div key={field.key} className={styles.field}>
                  <label htmlFor={field.key}>{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={field.key}
                      rows={3}
                      value={values[field.key] ?? ""}
                      onChange={(e) => setField(field.key, e.target.value)}
                    />
                  ) : field.type === "image" ? (
                    <div className={styles.imageField}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resolveContentImage(values[field.key] ?? field.default)}
                        alt=""
                      />
                      <label>
                        {uploading === field.key ? "Caricamento…" : "Cambia foto"}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/heic,image/webp"
                          disabled={uploading === field.key}
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              uploadImage(field.key, e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    </div>
                  ) : (
                    <input
                      id={field.key}
                      type="text"
                      value={values[field.key] ?? ""}
                      onChange={(e) => setField(field.key, e.target.value)}
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
