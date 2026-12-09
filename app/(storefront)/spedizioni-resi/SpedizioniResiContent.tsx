"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { parseContentList, useSiteContent } from "@/lib/data/content";

export function SpedizioniResiContent() {
  const content = useSiteContent();
  const sections = parseContentList(content["spedizioni_resi.sections"], []);

  return (
    <TextPage kicker="Aiuto" title="Spedizioni e resi">
      {sections.map((s, i) => (
        <section key={i}>
          <h2>{s.title}</h2>
          <ContentText text={s.text ?? ""} />
        </section>
      ))}
    </TextPage>
  );
}
