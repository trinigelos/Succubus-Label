"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { parseContentList, useSiteContent } from "@/lib/data/content";

export function CookieContent() {
  const content = useSiteContent();
  const sections = parseContentList(content["cookie.sections"], []);

  return (
    <TextPage
      kicker="Legale"
      title="Cookie"
      intro="Questa pagina sarà sostituita da un'informativa sui cookie redatta con un consulente legale. Il testo seguente è un contenuto provvisorio."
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
