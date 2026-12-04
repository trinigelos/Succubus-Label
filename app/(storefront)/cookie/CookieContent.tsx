"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { useSiteContent } from "@/lib/data/content";

export function CookieContent() {
  const content = useSiteContent();

  return (
    <TextPage
      kicker="Legale"
      title="Cookie"
      intro="Questa pagina sarà sostituita da un'informativa sui cookie redatta con un consulente legale. Il testo seguente è un contenuto provvisorio."
    >
      <section>
        <h2>Cookie tecnici</h2>
        <ContentText text={content["cookie.tecnici_text"]} />
      </section>
      <section>
        <h2>Cookie di analisi e marketing</h2>
        <ContentText text={content["cookie.analytics_text"]} />
      </section>
      <section>
        <h2>Elenco dei cookie</h2>
        <ContentText text={content["cookie.elenco_text"]} />
      </section>
    </TextPage>
  );
}
