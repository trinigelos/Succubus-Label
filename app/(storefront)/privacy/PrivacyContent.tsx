"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { useSiteContent } from "@/lib/data/content";

export function PrivacyContent() {
  const content = useSiteContent();

  return (
    <TextPage
      kicker="Legale"
      title="Privacy"
      intro="Questa pagina sarà sostituita da un'informativa redatta con un consulente legale, conforme al GDPR. Il testo seguente è un contenuto provvisorio."
    >
      <section>
        <h2>Titolare del trattamento</h2>
        <ContentText text={content["privacy.titolare_text"]} />
      </section>
      <section>
        <h2>Dati raccolti</h2>
        <ContentText text={content["privacy.dati_text"]} />
      </section>
      <section>
        <h2>Finalità e base giuridica</h2>
        <ContentText text={content["privacy.finalita_text"]} />
      </section>
      <section>
        <h2>Diritti dell&apos;interessata</h2>
        <ContentText text={content["privacy.diritti_text"]} />
      </section>
    </TextPage>
  );
}
