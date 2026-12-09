import { CONTENT_PAGES } from "@/lib/content-schema";
import { compressForUpload } from "@/lib/image-compression";
import { imageUrl } from "@/lib/data/product-helpers";
import { withBasePath } from "@/lib/base-path";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

const CONTENT_BUCKET = "site-content";

export function getContentDefaults(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const page of CONTENT_PAGES) {
    for (const section of page.sections) {
      for (const field of section.fields) {
        map[field.key] = field.type === "list" ? JSON.stringify(field.defaultItems) : field.default;
      }
    }
  }
  return map;
}

/** Parses a "list" field's stored JSON, falling back if it's missing or corrupted. */
export function parseContentList(
  value: string | undefined,
  fallback: Record<string, string>[]
): Record<string, string>[] {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export async function getSiteContent(): Promise<Record<string, string>> {
  const supabase = createClient();
  const { data, error } = await supabase.from("site_content").select("key, value");
  if (error) throw error;
  const merged = getContentDefaults();
  for (const row of data ?? []) merged[row.key] = row.value;
  return merged;
}

export async function saveSiteContent(entries: Record<string, string>): Promise<void> {
  if (Object.keys(entries).length === 0) return;
  const supabase = createClient();
  const rows = Object.entries(entries).map(([key, value]) => ({ key, value }));
  const { error } = await supabase.from("site_content").upsert(rows, { onConflict: "key" });
  if (error) throw new Error(error.message);
}

/** Uploads a replacement photo for a content field; returns the value to store for it. */
export async function uploadContentImage(file: File, fieldKey: string): Promise<string> {
  const supabase = createClient();
  const compressed = await compressForUpload(file);
  const path = `${fieldKey.replace(/\./g, "-")}-${Date.now()}.webp`;
  const { error } = await supabase.storage
    .from(CONTENT_BUCKET)
    .upload(path, compressed, { contentType: "image/webp", upsert: true });
  if (error) throw new Error(error.message);
  return `storage:${path}`;
}

/** A content image value is either `storage:<path>` (uploaded) or a bundled `/img/...` default. */
export function resolveContentImage(value: string): string {
  if (value.startsWith("storage:")) {
    return imageUrl(value.slice("storage:".length), CONTENT_BUCKET);
  }
  return withBasePath(value);
}

/** Loads site content once, starting from the defaults so there's no empty flash. */
export function useSiteContent(): Record<string, string> {
  const [content, setContent] = useState<Record<string, string>>(getContentDefaults);

  useEffect(() => {
    let cancelled = false;
    getSiteContent()
      .then((c) => {
        if (!cancelled) setContent(c);
      })
      .catch(() => {
        // Supabase not configured yet: the page keeps showing the defaults
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return content;
}
