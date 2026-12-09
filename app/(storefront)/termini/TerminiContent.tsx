"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { parseContentList, useSiteContent } from "@/lib/data/content";
import Link from "next/link";

export function TerminiContent() {
  const content = useSiteContent();
  const sections = parseContentList(content["termini.sections"], []);

  return (
    <TextPage
      kicker="Legale"
      title="Termini e condizioni"
      intro="Questa pagina sarà sostituita da termini di vendita redatti con un consulente legale. Il testo seguente è un contenuto provvisorio."
    >
      {sections.map((s, i) => (
        <section key={i}>
          <h2>{s.title}</h2>
          <ContentText text={s.text ?? ""} />
        </section>
      ))}
      <section>
        <h2>Spedizione e consegna</h2>
        <p>
          Consulta la pagina <Link href="/spedizioni-resi">Spedizioni e resi</Link>{" "}
          per tempi, costi e diritto di recesso.
        </p>
      </section>
    </TextPage>
  );
}
