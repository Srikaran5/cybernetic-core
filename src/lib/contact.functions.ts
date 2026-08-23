import { createServerFn } from "@tanstack/react-start";
import nodemailer from "nodemailer";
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
  value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

/**
 * Sends the contact message server-side.
 * Configure GMAIL_USER and GMAIL_APP_PASSWORD server-side. Credentials never reach the browser.
 */
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const to = process.env["CONTACT_EMAIL"] ?? "srikarancse@gmail.com";
    const gmailUser = process.env["GMAIL_USER"];
    const gmailAppPassword = process.env["GMAIL_APP_PASSWORD"];

    if (!gmailUser || !gmailAppPassword) {
      return {
        ok: false as const,
        code: "EMAIL_NOT_CONFIGURED" as const,
        error:
          "Email delivery is not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD secrets.",
      };
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailAppPassword },
    });

    try {
      await transporter.sendMail({
        from: gmailUser,
        to,
        replyTo: data.email,
        subject: `[Portfolio] ${data.subject}`,
        html: `<h2>New portfolio message</h2>
<p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
<p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
<pre style="white-space:pre-wrap;font-family:inherit">${escapeHtml(data.message)}</pre>`,
      });
    } catch (error) {
      console.error("Contact email failed", error);
      return { ok: false as const, error: "Delivery failed. Please try again later." };
    }

    return { ok: true as const };
  });
