"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { useSiteContent } from "@/lib/data/content";

export function GuidaTaglieContent() {
  const content = useSiteContent();

  return (
    <TextPage
      kicker="Aiuto"
      title="Guida alle taglie"
      intro="Le taglie vanno da XS a XL, più Taglia unica per alcuni accessori. In caso di dubbio, scegli la taglia più grande tra le due."
    >
      <section>
        <h2>Tabella delle misure</h2>
        <ContentText text={content["guida_taglie.tabella_text"]} />
      </section>
      <section>
        <h2>Come misurarsi</h2>
        <ContentText text={content["guida_taglie.misurarsi_text"]} />
      </section>
      <section>
        <h2>Serve ancora aiuto?</h2>
        <ContentText text={content["guida_taglie.aiuto_text"]} />
      </section>
    </TextPage>
  );
}
