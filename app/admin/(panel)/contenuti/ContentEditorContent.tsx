"use client";

import { CONTENT_PAGES, type ContentListField } from "@/lib/content-schema";
import {
  getSiteContent,
  parseContentList,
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

  function getListItems(field: ContentListField): Record<string, string>[] {
    return parseContentList(values[field.key], field.defaultItems);
  }

  function addListItem(field: ContentListField) {
    const blank: Record<string, string> = {};
    for (const sub of field.itemFields) blank[sub.key] = "";
    setField(field.key, JSON.stringify([...getListItems(field), blank]));
  }

  function removeListItem(field: ContentListField, index: number) {
    setField(field.key, JSON.stringify(getListItems(field).filter((_, i) => i !== index)));
  }

  function updateListItem(field: ContentListField, index: number, subKey: string, value: string) {
    const next = getListItems(field).map((item, i) =>
      i === index ? { ...item, [subKey]: value } : item
    );
    setField(field.key, JSON.stringify(next));
  }

  async function uploadListItemImage(field: ContentListField, index: number, subKey: string, file: File) {
    const uploadKey = `${field.key}.${index}.${subKey}`;
    setUploading(uploadKey);
    setError(null);
    try {
      const value = await uploadContentImage(file, uploadKey);
      updateListItem(field, index, subKey, value);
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
              {section.fields.map((field) =>
                field.type === "list" ? (
                  <div key={field.key} className={styles.listField}>
                    <label>{field.label}</label>
                    {getListItems(field).map((item, index) => (
                      <div key={index} className={styles.listItem}>
                        <div className={styles.listItemHeader}>
                          <span>
                            {field.itemLabel} {index + 1}
                          </span>
                          <button
                            type="button"
                            className={styles.removeBtn}
                            onClick={() => removeListItem(field, index)}
                          >
                            Rimuovi
                          </button>
                        </div>
                        {field.itemFields.map((sub) => {
                          const subId = `${field.key}.${index}.${sub.key}`;
                          return (
                            <div key={sub.key} className={styles.field}>
                              <label htmlFor={subId}>{sub.label}</label>
                              {sub.type === "textarea" ? (
                                <textarea
                                  id={subId}
                                  rows={3}
                                  value={item[sub.key] ?? ""}
                                  onChange={(e) => updateListItem(field, index, sub.key, e.target.value)}
                                />
                              ) : sub.type === "image" ? (
                                <div className={styles.imageField}>
                                  {item[sub.key] ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={resolveContentImage(item[sub.key])} alt="" />
                                  ) : null}
                                  <label>
                                    {uploading === subId ? "Caricamento…" : "Cambia foto"}
                                    <input
                                      type="file"
                                      accept="image/jpeg,image/png,image/heic,image/webp"
                                      disabled={uploading === subId}
                                      onChange={(e) => {
                                        if (e.target.files && e.target.files[0]) {
                                          uploadListItemImage(field, index, sub.key, e.target.files[0]);
                                        }
                                      }}
                                    />
                                  </label>
                                </div>
                              ) : (
                                <input
                                  id={subId}
                                  type="text"
                                  value={item[sub.key] ?? ""}
                                  onChange={(e) => updateListItem(field, index, sub.key, e.target.value)}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                    <button type="button" className={styles.addItemBtn} onClick={() => addListItem(field)}>
                      + Aggiungi {field.itemLabel.toLowerCase()}
                    </button>
                  </div>
                ) : (
                  <div key={field.key} className={styles.field}>
                    {field.type !== "toggle" ? (
                      <label htmlFor={field.key}>{field.label}</label>
                    ) : null}
                    {field.type === "toggle" ? (
                      <label className={styles.toggleField}>
                        <input
                          type="checkbox"
                          checked={(values[field.key] ?? field.default) === "true"}
                          onChange={(e) =>
                            setField(field.key, e.target.checked ? "true" : "false")
                          }
                        />
                        {field.label}
                      </label>
                    ) : field.type === "textarea" ? (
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
                )
              )}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
