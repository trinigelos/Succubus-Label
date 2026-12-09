// Sends the "your order shipped" email via Resend. Runs as a Supabase Edge
// Function because the Resend API key must stay secret — this static site
// has no server of its own to hold it.
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "Unauthorized" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  const callerClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userError } = await callerClient.auth.getUser();
  const callerEmail = userData.user?.email;
  if (userError || !callerEmail) return json({ error: "Unauthorized" }, 401);

  const admin = createClient(supabaseUrl, serviceRoleKey);

  const { data: adminRow } = await admin
    .from("app_admins")
    .select("email")
    .eq("email", callerEmail)
    .maybeSingle();
  if (!adminRow) return json({ error: "Forbidden" }, 403);

  const { orderId } = await req.json().catch(() => ({}));
  if (!orderId) return json({ error: "orderId is required" }, 400);

  const { data: order, error: orderError } = await admin
    .from("orders")
    .select("number, email, confirmation_token, tracking_code, tracking_url, status")
    .eq("id", orderId)
    .single();
  if (orderError || !order) return json({ error: "Order not found" }, 404);
  if (order.status !== "shipped" || !order.tracking_code) {
    return json({ error: "Order has no tracking code yet" }, 400);
  }

  const siteUrl = Deno.env.get("SITE_URL") ?? "";
  const orderUrl = `${siteUrl}/ordine?numero=${order.number}&t=${order.confirmation_token}`;

  const trackingLinkHtml = order.tracking_url
    ? `<p style="margin:20px 0 0"><a href="${order.tracking_url}" style="color:#f2f0ed;text-decoration:underline;">Segui la spedizione →</a></p>`
    : "";

  const html = `
    <div style="background:#000000;padding:40px 24px;font-family:'Helvetica Neue',Arial,sans-serif;color:#f2f0ed;">
      <div style="max-width:520px;margin:0 auto;">
        <p style="font-family:Georgia,'Times New Roman',serif;font-size:26px;letter-spacing:0.06em;color:#f2f0ed;text-align:center;margin:0 0 4px;">SUCCUBUS</p>
        <p style="font-size:10px;letter-spacing:0.5em;color:#a6a29c;text-align:center;margin:0 0 32px;">LABEL</p>
        <p style="font-size:20px;margin:0 0 20px;">Il tuo ordine è partito.</p>
        <p style="font-size:15px;line-height:1.6;">Ordine <strong>#${order.number}</strong>, numero di tracking: <strong>${order.tracking_code}</strong>.</p>
        ${trackingLinkHtml}
        <p style="margin:20px 0 0"><a href="${orderUrl}" style="color:#f2f0ed;text-decoration:underline;">Vedi il tuo ordine →</a></p>
        <hr style="border-color:#1e1e1e;margin:32px 0 20px;" />
        <p style="font-size:12px;color:#a6a29c;text-align:center;margin:0;">Succubus Label — The black label of lingerie</p>
      </div>
    </div>
  `;

  const resendKey = Deno.env.get("RESEND_API_KEY");
  if (!resendKey) return json({ error: "RESEND_API_KEY not configured" }, 500);
  const emailFrom = Deno.env.get("EMAIL_FROM") ?? "Succubus Label <ordini@succubuslabel.it>";

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: emailFrom,
      to: order.email,
      subject: `Il tuo ordine #${order.number} è partito`,
      html,
    }),
  });

  if (!resendRes.ok) {
    return json({ error: `Resend error: ${await resendRes.text()}` }, 502);
  }

  return json({ ok: true });
});
