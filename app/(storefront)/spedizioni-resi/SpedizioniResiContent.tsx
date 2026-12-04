"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { useSiteContent } from "@/lib/data/content";

export function SpedizioniResiContent() {
  const content = useSiteContent();

  return (
    <TextPage kicker="Aiuto" title="Spedizioni e resi">
      <section>
        <h2>Spedizioni</h2>
        <ContentText text={content["spedizioni_resi.shipping_text"]} />
        <ContentText text={content["spedizioni_resi.shipping_note"]} />
      </section>
      <section>
        <h2>Imballo discreto</h2>
        <ContentText text={content["spedizioni_resi.packaging_text"]} />
      </section>
      <section>
        <h2>Diritto di recesso</h2>
        <ContentText text={content["spedizioni_resi.recesso_text"]} />
      </section>
      <section>
        <h2>Come restituire un ordine</h2>
        <ContentText text={content["spedizioni_resi.come_restituire_text"]} />
      </section>
    </TextPage>
  );
}
