// Registry of every piece of text/photo on the public pages that the
// admin panel lets you edit (app/admin/(panel)/contenuti). Each field's
// `default` (or `defaultItems`, for a repeatable "list" field) is exactly
// what's hardcoded in the page today, so a brand-new site (nothing edited
// yet) looks identical to before this existed.
//
// Brand wordmarks ("SUCCUBUS", "Black is / A CHOICE"...) and a couple of
// sections with inline links are left out on purpose — see CAMBIOS
// follow-up notes in the admin page itself.

export type ContentFieldType = "text" | "textarea" | "image" | "toggle";

export interface ContentField {
  key: string;
  label: string;
  type: ContentFieldType;
  default: string;
}

/** A sub-field inside one item of a repeatable "list" field. */
export interface ContentListItemField {
  key: string;
  label: string;
  type: ContentFieldType;
}

/** A repeatable group of blocks (cards, photos, sections…) the admin can add to or remove from. */
export interface ContentListField {
  key: string;
  label: string;
  type: "list";
  itemLabel: string;
  itemFields: ContentListItemField[];
  defaultItems: Record<string, string>[];
}

export type ContentFieldOrList = ContentField | ContentListField;

export interface ContentSection {
  title: string;
  fields: ContentFieldOrList[];
}

export interface ContentPageSchema {
  slug: string;
  title: string;
  sections: ContentSection[];
}

const DETAIL_ITEM_FIELDS: ContentListItemField[] = [
  { key: "title", label: "Titolo", type: "text" },
  { key: "copy", label: "Testo", type: "text" },
  { key: "image", label: "Foto", type: "image" },
];

const SECTION_ITEM_FIELDS: ContentListItemField[] = [
  { key: "title", label: "Titolo", type: "text" },
  { key: "text", label: "Testo", type: "textarea" },
];

const LINK_ITEM_FIELDS: ContentListItemField[] = [
  { key: "label", label: "Testo mostrato", type: "text" },
  { key: "url", label: "Link (es. /shop, /shop?categoria=set, https://...)", type: "text" },
  { key: "tag", label: "Etichetta piccola (facoltativa, es. “Presto”)", type: "text" },
];

export const CONTENT_PAGES: ContentPageSchema[] = [
  {
    slug: "header",
    title: "Intestazione e menu",
    sections: [
      {
        title: "Barra annuncio",
        fields: [
          { key: "header.announcement", label: "Testo della barra in alto", type: "text", default: "Spedizione sempre Express · Day to day in arrivo presto" },
        ],
      },
      {
        title: "Menu — Succubus Label",
        fields: [
          { key: "header.menu_grandi_title", label: "Titolo colonna", type: "text", default: "Succubus Label" },
          {
            key: "header.menu_grandi",
            label: "Voci",
            type: "list",
            itemLabel: "Voce",
            itemFields: LINK_ITEM_FIELDS,
            defaultItems: [
              { label: "Lingerie", url: "/shop", tag: "" },
              { label: "Day to day", url: "/#daytoday", tag: "Presto" },
              { label: "Outlet", url: "/outlet", tag: "Sale" },
              { label: "Chi sono", url: "/#chi", tag: "" },
            ],
          },
        ],
      },
      {
        title: "Menu — Categorie",
        fields: [
          { key: "header.menu_categorie_title", label: "Titolo colonna", type: "text", default: "Categorie" },
          {
            key: "header.menu_categorie",
            label: "Voci",
            type: "list",
            itemLabel: "Voce",
            itemFields: LINK_ITEM_FIELDS,
            defaultItems: [
              { label: "Set", url: "/shop?categoria=set" },
              { label: "Harness", url: "/shop?categoria=harness" },
              { label: "Body", url: "/shop?categoria=body" },
              { label: "Reggiseni", url: "/shop?categoria=reggiseni" },
              { label: "Accessori", url: "/shop?categoria=accessori" },
            ],
          },
        ],
      },
      {
        title: "Menu — Aiuto",
        fields: [
          { key: "header.menu_aiuto_title", label: "Titolo colonna", type: "text", default: "Aiuto" },
          {
            key: "header.menu_aiuto",
            label: "Voci",
            type: "list",
            itemLabel: "Voce",
            itemFields: LINK_ITEM_FIELDS,
            defaultItems: [
              { label: "Guida alle taglie", url: "/guida-taglie" },
              { label: "Spedizioni e resi", url: "/spedizioni-resi" },
              { label: "Contatti", url: "/#contatti" },
              { label: "Instagram", url: "https://www.instagram.com/succubus.label_17.10/" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "home",
    title: "Home",
    sections: [
      {
        title: "Copertina",
        fields: [
          { key: "home.hero_claim", label: "Frase sotto il logo", type: "text", default: "The black label of lingerie" },
          { key: "home.hero_cta_shop", label: "Pulsante “Shop lingerie”", type: "text", default: "Shop lingerie" },
          { key: "home.hero_cta_daytoday", label: "Pulsante “Day to day”", type: "text", default: "Day to day — presto" },
          { key: "home.hero_image_1", label: "Foto 1", type: "image", default: "/img/casa.jpg" },
          { key: "home.hero_image_2", label: "Foto 2", type: "image", default: "/img/graffiti.jpg" },
          { key: "home.hero_image_3", label: "Foto 3", type: "image", default: "/img/tramonto.jpg" },
        ],
      },
      {
        title: "Lingerie in evidenza",
        fields: [
          { key: "home.lingerie_kicker", label: "Etichetta piccola", type: "text", default: "Collezione" },
          { key: "home.lingerie_heading", label: "Titolo", type: "text", default: "Lingerie" },
          { key: "home.lingerie_cta", label: "Link “Tutto”", type: "text", default: "Tutto" },
        ],
      },
      {
        title: "Manifesto",
        fields: [
          { key: "home.manifesto_visible", label: "Mostra questa sezione", type: "toggle", default: "true" },
          { key: "home.manifesto_text", label: "Testo", type: "textarea", default: "Intimates & noir aesthetics. Ogni pezzo è nero, sempre — e lo indosso prima io." },
        ],
      },
      {
        title: "Day to day",
        fields: [
          { key: "home.daytoday_visible", label: "Mostra questa sezione", type: "toggle", default: "true" },
          { key: "home.daytoday_heading_1", label: "Titolo (riga 1)", type: "text", default: "Day to day." },
          { key: "home.daytoday_heading_2", label: "Titolo (riga 2, in risalto)", type: "text", default: "ONLY BLACK" },
          { key: "home.daytoday_kicker", label: "Etichetta piccola", type: "text", default: "Nuova linea · in arrivo" },
          { key: "home.daytoday_copy", label: "Testo", type: "textarea", default: "Lo stesso nero, fuori casa. Capi per tutti i giorni, pensati per essere portati con la stessa attitudine." },
          { key: "home.daytoday_email_label", label: "Etichetta del campo email", type: "text", default: "La tua email" },
          { key: "home.daytoday_email_button", label: "Testo del pulsante", type: "text", default: "Avvisami" },
          { key: "home.daytoday_image_1", label: "Foto 1", type: "image", default: "/img/tee.jpg" },
          { key: "home.daytoday_image_2", label: "Foto 2", type: "image", default: "/img/onlyblack.jpg" },
          { key: "home.daytoday_image_3", label: "Foto 3", type: "image", default: "/img/serious.jpg" },
        ],
      },
      {
        title: "Chi sono",
        fields: [
          { key: "home.chi_visible", label: "Mostra questa sezione", type: "toggle", default: "true" },
          { key: "home.chi_heading_1", label: "Titolo (riga 1)", type: "text", default: "Nessuno lo vede." },
          { key: "home.chi_heading_2", label: "Titolo (riga 2, in risalto)", type: "text", default: "IO SÌ." },
          { key: "home.chi_kicker", label: "Etichetta piccola", type: "text", default: "Chi sono" },
          { key: "home.chi_quote", label: "Citazione", type: "textarea", default: "“Kinda chic — il modo in cui sto creando qualcosa nell'ombra.”" },
          { key: "home.chi_copy", label: "Testo", type: "textarea", default: "La mia storia arriva presto qui: chi sono, come è nata Succubus il 17.10, come scelgo e preparo ogni pezzo." },
          { key: "home.chi_image", label: "Foto", type: "image", default: "/img/candele.jpg" },
        ],
      },
      {
        title: "Dettagli",
        fields: [
          {
            key: "home.details",
            label: "Riquadri",
            type: "list",
            itemLabel: "Riquadro",
            itemFields: DETAIL_ITEM_FIELDS,
            defaultItems: [
              { title: "Spedizione sempre Express", copy: "Ogni ordine parte impacchettato a mano.", image: "/img/gatto.jpg" },
              { title: "Le ragazze Succubus", copy: "Le clienti che indossano i pezzi, con il loro permesso.", image: "/img/polsino.jpg" },
              { title: "Anche su Vinted", copy: "Per spedizioni convenienti in tutta Europa.", image: "/img/ciliegie.jpg" },
            ],
          },
        ],
      },
      {
        title: "Instagram",
        fields: [
          { key: "home.instagram_handle", label: "Nome utente mostrato", type: "text", default: "@succubus.label_17.10" },
          { key: "home.instagram_url", label: "Link a Instagram", type: "text", default: "https://www.instagram.com/succubus.label_17.10/" },
          { key: "home.instagram_cta", label: "Testo del link", type: "text", default: "Seguimi su Instagram →" },
          {
            key: "home.instagram_photos",
            label: "Foto",
            type: "list",
            itemLabel: "Foto",
            itemFields: [{ key: "image", label: "Foto", type: "image" }],
            defaultItems: [
              { image: "/img/choice.jpg" },
              { image: "/img/viola.jpg" },
              { image: "/img/nessuno.jpg" },
              { image: "/img/tramonto.jpg" },
              { image: "/img/graffiti.jpg" },
              { image: "/img/tee.jpg" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "footer",
    title: "Footer (in fondo a tutte le pagine)",
    sections: [
      {
        title: "Marchio",
        fields: [
          { key: "footer.brand_claim", label: "Frase sotto il logo", type: "text", default: "Intimates & noir aesthetics" },
          { key: "footer.copyright", label: "Riga di copyright", type: "text", default: "© 2026 Succubus Label — The black label of lingerie" },
        ],
      },
      {
        title: "Shop",
        fields: [
          { key: "footer.shop_title", label: "Titolo colonna", type: "text", default: "Shop" },
          {
            key: "footer.shop_links",
            label: "Voci",
            type: "list",
            itemLabel: "Voce",
            itemFields: LINK_ITEM_FIELDS,
            defaultItems: [
              { label: "Lingerie", url: "/shop" },
              { label: "Harness", url: "/shop?categoria=harness" },
              { label: "Day to day", url: "/#daytoday" },
            ],
          },
        ],
      },
      {
        title: "Aiuto",
        fields: [
          { key: "footer.help_title", label: "Titolo colonna", type: "text", default: "Aiuto" },
          {
            key: "footer.help_links",
            label: "Voci",
            type: "list",
            itemLabel: "Voce",
            itemFields: LINK_ITEM_FIELDS,
            defaultItems: [
              { label: "Guida alle taglie", url: "/guida-taglie" },
              { label: "Spedizioni e resi", url: "/spedizioni-resi" },
              { label: "Termini", url: "/termini" },
              { label: "Privacy", url: "/privacy" },
              { label: "Cookie", url: "/cookie" },
            ],
          },
        ],
      },
      {
        title: "Contatti",
        fields: [
          { key: "footer.contacts_title", label: "Titolo colonna", type: "text", default: "Contatti" },
          {
            key: "footer.contacts",
            label: "Righe di contatto",
            type: "list",
            itemLabel: "Contatto",
            itemFields: [
              { key: "text", label: "Testo mostrato", type: "text" },
              { key: "url", label: "Link (facoltativo, lascia vuoto per solo testo)", type: "text" },
            ],
            defaultItems: [
              { text: "[email]", url: "" },
              { text: "Instagram", url: "https://www.instagram.com/succubus.label_17.10/" },
              { text: "[Vinted]", url: "" },
            ],
          },
          { key: "footer.legal_line", label: "Riga dati legali (ragione sociale · P.IVA · indirizzo)", type: "text", default: "[Ragione sociale] · P.IVA [in attesa] · [indirizzo]" },
        ],
      },
    ],
  },
  {
    slug: "spedizioni-resi",
    title: "Spedizioni e resi",
    sections: [
      {
        title: "Sezioni",
        fields: [
          {
            key: "spedizioni_resi.sections",
            label: "Sezioni della pagina",
            type: "list",
            itemLabel: "Sezione",
            itemFields: SECTION_ITEM_FIELDS,
            defaultItems: [
              {
                title: "Spedizioni",
                text: "Ogni ordine parte impacchettato a mano, in un imballo neutro: senza logo né descrizione del contenuto all'esterno. Spediamo sempre in Express, sia in Italia che in Europa. A Reggio Emilia, per alcuni CAP, è disponibile anche la consegna a mano: giorno e luogo si accordano su WhatsApp.\n\nCorriere, costi esatti e soglia di spedizione gratuita — in attesa dei dati definitivi.",
              },
              { title: "Imballo discreto", text: "Al checkout puoi lasciare attiva la casella “Imballo discreto”, selezionata di default: il pacco non riporta il nome del negozio né il contenuto." },
              { title: "Diritto di recesso", text: "Hai 14 giorni dalla consegna per restituire il prodotto. Per motivi di igiene, i capi di lingerie possono essere restituiti solo se il sigillo o l'etichetta igienica sono ancora intatti e non rimossi." },
              { title: "Come restituire un ordine", text: "Procedura e indirizzo di reso — in attesa della politica di resi definitiva." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "termini",
    title: "Termini e condizioni",
    sections: [
      {
        title: "Sezioni",
        fields: [
          {
            key: "termini.sections",
            label: "Sezioni della pagina (oltre a “Spedizione e consegna”, fissa)",
            type: "list",
            itemLabel: "Sezione",
            itemFields: SECTION_ITEM_FIELDS,
            defaultItems: [
              { title: "Il venditore", text: "Ragione sociale, P.IVA e indirizzo del venditore — in attesa." },
              { title: "Prezzi e pagamento", text: "I prezzi sono indicati in euro e comprendono l'IVA. Confermiamo l'ordine e il pagamento via WhatsApp; l'ordine viene preparato solo dopo la ricezione dell'importo." },
              { title: "Legge applicabile", text: "Legge applicabile e foro competente — in attesa di validazione legale." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy",
    sections: [
      {
        title: "Sezioni",
        fields: [
          {
            key: "privacy.sections",
            label: "Sezioni della pagina",
            type: "list",
            itemLabel: "Sezione",
            itemFields: SECTION_ITEM_FIELDS,
            defaultItems: [
              { title: "Titolare del trattamento", text: "Ragione sociale, indirizzo e contatti del titolare — in attesa." },
              { title: "Dati raccolti", text: "Dati di contatto e di spedizione forniti al checkout, dati dell'account del pannello amministrativo e dati tecnici di navigazione." },
              { title: "Finalità e base giuridica", text: "Finalità del trattamento (evasione ordini, assistenza, newsletter) e relativa base giuridica — in attesa di validazione legale." },
              { title: "Diritti dell'interessata", text: "Diritti di accesso, rettifica, cancellazione e contatto del DPO — in attesa." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "cookie",
    title: "Cookie",
    sections: [
      {
        title: "Sezioni",
        fields: [
          {
            key: "cookie.sections",
            label: "Sezioni della pagina",
            type: "list",
            itemLabel: "Sezione",
            itemFields: SECTION_ITEM_FIELDS,
            defaultItems: [
              { title: "Cookie tecnici", text: "Usati per far funzionare il sito e il carrello: sempre attivi, non richiedono consenso." },
              { title: "Cookie di analisi e marketing", text: "Vengono caricati solo dopo il tuo consenso esplicito, tramite il banner mostrato alla prima visita. Puoi cambiare scelta in qualsiasi momento." },
              { title: "Elenco dei cookie", text: "Elenco dettagliato di cookie, finalità e durata — in attesa dell'attivazione degli strumenti di analisi." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "guida-taglie",
    title: "Guida alle taglie",
    sections: [
      {
        title: "Sezioni",
        fields: [
          {
            key: "guida_taglie.sections",
            label: "Sezioni della pagina",
            type: "list",
            itemLabel: "Sezione",
            itemFields: SECTION_ITEM_FIELDS,
            defaultItems: [
              { title: "Tabella delle misure", text: "Tabella con le misure in centimetri per ogni taglia — in attesa dei dati definitivi." },
              { title: "Come misurarsi", text: "Seno: misura il punto più prominente del seno, con il reggiseno indosso. Vita: misura il punto più stretto, di solito sopra l'ombelico. Fianchi: misura il punto più largo." },
              { title: "Serve ancora aiuto?", text: "Scrivi a [email] con la tua taglia abituale: ti rispondo io." },
            ],
          },
        ],
      },
    ],
  },
];
