import { formatCents } from "@/lib/format";
import { buildWhatsAppLink, orderWhatsAppMessage, type WhatsAppOrderDetails } from "@/lib/whatsapp";
import { Button, Text } from "@react-email/components";
import { EmailLayout } from "./EmailLayout";

export function OrderReceivedWhatsAppEmail({
  whatsappNumber,
  details,
}: {
  whatsappNumber: string;
  details: WhatsAppOrderDetails;
}) {
  const waLink = buildWhatsAppLink(whatsappNumber, orderWhatsAppMessage(details));

  return (
    <EmailLayout previewText={`Ordine #${details.orderNumber} ricevuto — continua su WhatsApp`}>
      <Text style={{ fontSize: 20, margin: "0 0 20px" }}>
        Ordine #{details.orderNumber} ricevuto.
      </Text>
      <Text>
        Le taglie sono riservate. Scrivici su WhatsApp per ricevere il link
        per pagare {formatCents(details.totalCents)}.
      </Text>
      <Button
        href={waLink}
        style={{
          background: "#f2f0ed",
          color: "#000000",
          padding: "14px 24px",
          fontSize: 13,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginTop: 16,
        }}
      >
        Continua su WhatsApp
      </Button>
    </EmailLayout>
  );
}

export default OrderReceivedWhatsAppEmail;
