import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(160),
  subject: z.string().trim().min(3, "Subject is too short").max(120),
  message: z.string().trim().min(20, "Tell me a bit more (20+ characters)").max(2000),
  // simple honeypot: must stay empty
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

/**
 * Sends the contact message server-side.
 * Configure secrets: CONTACT_EMAIL (destination) and RESEND_API_KEY (+ optional
 * CONTACT_FROM_EMAIL). Credentials never reach the browser.
 */
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const to = process.env["CONTACT_EMAIL"];
    const apiKey = process.env["RESEND_API_KEY"];
    const from = process.env["CONTACT_FROM_EMAIL"] ?? "Portfolio <onboarding@resend.dev>";
    const gatewayKey = process.env["LOVABLE_API_KEY"];

    if (!to || !apiKey) {
      return {
        ok: false as const,
        error:
          "Email delivery is not configured yet. Add the CONTACT_EMAIL and RESEND_API_KEY secrets to enable sending.",
      };
    }

    const endpoint = gatewayKey
      ? "https://connector-gateway.lovable.dev/resend/emails"
      : "https://api.resend.com/emails";

    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (gatewayKey) {
      headers["Authorization"] = `Bearer ${gatewayKey}`;
      headers["X-Connection-Api-Key"] = apiKey;
    } else {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `[Portfolio] ${data.subject}`,
        html: `<h2>New portfolio message</h2>
<p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
<p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
<pre style="white-space:pre-wrap;font-family:inherit">${escapeHtml(data.message)}</pre>`,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error("Contact email failed", response.status, body);
      return { ok: false as const, error: `Delivery failed (${response.status}). Please try again later.` };
    }

    return { ok: true as const };
  });
