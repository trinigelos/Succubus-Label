import { formatCents } from "@/lib/format";

export function buildWhatsAppLink(phone: string, message: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

const SHIPPING_LABELS: Record<string, string> = {
  express_it: "Express · Italia",
  express_eu: "Express · Europa",
  hand_re: "Consegna a mano · Reggio Emilia",
};

const PAYMENT_LABELS: Record<string, string> = {
  paypal: "PayPal",
  bonifico: "Bonifico bancario",
  whatsapp: "WhatsApp",
};

export type WhatsAppOrderDetails = {
  orderNumber: number;
  totalCents: number;
  customerName: string;
  phone?: string | null;
  address: {
    line1: string;
    line2?: string;
    postalCode: string;
    city: string;
  };
  shippingMethod: string;
  paymentMethod: string;
  items: { name: string; size: string; qty: number }[];
  adminLink: string;
};

/** Detailed message a customer sends to confirm a WhatsApp-payment order, with everything the admin needs. */
export function orderWhatsAppMessage(details: WhatsAppOrderDetails): string {
  const itemLines = details.items
    .map((item) => `— ${item.name}, taglia ${item.size} × ${item.qty}`)
    .join("\n");

  const addressLine = [
    details.address.line1,
    details.address.line2,
    `${details.address.postalCode} ${details.address.city}`,
  ]
    .filter(Boolean)
    .join(", ");

  return [
    `Ciao! Ho appena fatto l'ordine #${details.orderNumber} su Succubus Label.`,
    "",
    `Cliente: ${details.customerName}`,
    details.phone ? `Telefono: ${details.phone}` : null,
    `Indirizzo: ${addressLine}`,
    "",
    "Articoli:",
    itemLines,
    "",
    `Spedizione: ${SHIPPING_LABELS[details.shippingMethod] ?? details.shippingMethod}`,
    `Pagamento: ${PAYMENT_LABELS[details.paymentMethod] ?? details.paymentMethod}`,
    `Totale: ${formatCents(details.totalCents)}`,
    "",
    `Vedi l'ordine nel pannello: ${details.adminLink}`,
    "",
    "Mi mandi il link per pagare?",
  ]
    .filter((line) => line !== null)
    .join("\n");
}
