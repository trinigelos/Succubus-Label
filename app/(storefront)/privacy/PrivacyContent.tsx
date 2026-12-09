"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { parseContentList, useSiteContent } from "@/lib/data/content";

export function PrivacyContent() {
  const content = useSiteContent();
  const sections = parseContentList(content["privacy.sections"], []);

  return (
    <TextPage
      kicker="Legale"
      title="Privacy"
      intro="Questa pagina sarà sostituita da un'informativa redatta con un consulente legale, conforme al GDPR. Il testo seguente è un contenuto provvisorio."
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
