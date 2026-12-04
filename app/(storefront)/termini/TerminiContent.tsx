"use client";

import { ContentText } from "@/components/ContentText";
import { TextPage } from "@/components/TextPage";
import { useSiteContent } from "@/lib/data/content";
import Link from "next/link";

export function TerminiContent() {
  const content = useSiteContent();

  return (
    <TextPage
      kicker="Legale"
      title="Termini e condizioni"
      intro="Questa pagina sarà sostituita da termini di vendita redatti con un consulente legale. Il testo seguente è un contenuto provvisorio."
    >
      <section>
        <h2>Il venditore</h2>
        <ContentText text={content["termini.venditore_text"]} />
      </section>
      <section>
        <h2>Prezzi e pagamento</h2>
        <ContentText text={content["termini.pagamento_text"]} />
      </section>
      <section>
        <h2>Spedizione e consegna</h2>
        <p>
          Consulta la pagina <Link href="/spedizioni-resi">Spedizioni e resi</Link>{" "}
          per tempi, costi e diritto di recesso.
        </p>
      </section>
      <section>
        <h2>Legge applicabile</h2>
        <ContentText text={content["termini.legge_text"]} />
      </section>
    </TextPage>
  );
}
