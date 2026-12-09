"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { parseContentList, useSiteContent } from "@/lib/data/content";

export function GuidaTaglieContent() {
  const content = useSiteContent();
  const sections = parseContentList(content["guida_taglie.sections"], []);

  return (
    <TextPage
      kicker="Aiuto"
      title="Guida alle taglie"
      intro="Le taglie vanno da XS a XL, più Taglia unica per alcuni accessori. In caso di dubbio, scegli la taglia più grande tra le due."
    >
      {sections.map((s, i) => (
        <section key={i}>
          <h2>{s.title}</h2>
          <ContentText text={s.text ?? ""} />
        </section>
      ))}
    </TextPage>
  );
}
