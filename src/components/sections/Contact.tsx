import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertTriangle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  FileText,
} from "lucide-react";
import { GlassCard } from "@/components/kit/GlassCard";
import { SecureChannelObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { contactSchema } from "@/lib/contact.functions";
import { sendContactMessage } from "@/lib/contact.functions";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

async function submitToNetlifyForm(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string | undefined;
}) {
  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      "form-name": "contact",
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      company: data.company ?? "",
    }),
  });

  if (!response.ok) throw new Error("Netlify form submission failed");
}

const fields = [
  { id: "name", label: "NAME", type: "text", placeholder: "Enter Your Name", autoComplete: "name" },
  {
    id: "email",
    label: "EMAIL",
    type: "email",
    placeholder: "you@domain.com",
    autoComplete: "email",
  },
  {
    id: "subject",
    label: "SUBJECT",
    type: "text",
    placeholder: "Let's build something together",
    autoComplete: "off",
  },
] as const;

export function Contact() {
  const send = useServerFn(sendContactMessage);
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setState("error");
      setFeedback("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    setState("sending");
    setFeedback("");
    try {
      const result = await send({ data: parsed.data });
      if (result.ok) {
        setState("sent");
        setFeedback("Message transmitted. I'll reply to your email shortly.");
        setValues({ name: "", email: "", subject: "", message: "", company: "" });
      } else if (result.code === "EMAIL_NOT_CONFIGURED") {
        await submitToNetlifyForm(parsed.data);
        setState("sent");
        setFeedback("Message received. I'll reply to your email shortly.");
        setValues({ name: "", email: "", subject: "", message: "", company: "" });
      } else {
        setState("error");
        setFeedback(result.error);
      }
    } catch {
      setState("error");
      setFeedback("Transmission failed. Please try again in a moment.");
    }
  };

  const inputClass = (invalid?: string) =>
    cn(
      "w-full rounded-md border bg-background/50 px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60",
      invalid ? "border-destructive" : "border-input focus:border-primary",
    );

  const details = [
    { icon: Mail, label: "EMAIL", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Github, label: "GITHUB", value: profile.github, href: profile.github },
    { icon: Linkedin, label: "LINKEDIN", value: profile.linkedin, href: profile.linkedin },
    { icon: MapPin, label: "LOCATION", value: profile.location, href: undefined },
    { icon: FileText, label: "RESUME", value: profile.resumeUrl, href: profile.resumeUrl },
  ];

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="10"
        label="SECURE CHANNEL"
        title="Get in touch"
        description="Have a project, opportunity, or collaboration in mind? Send me a message and I’ll get back to you as soon as possible."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal from="up" scale>
          <GlassCard className="p-6 sm:p-8">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((f) => (
                  <div key={f.id} className={f.id === "subject" ? "sm:col-span-2" : undefined}>
                    <label htmlFor={f.id} className="hud-label mb-2 block">
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      value={values[f.id]}
                      onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                      aria-invalid={Boolean(errors[f.id])}
                      aria-describedby={errors[f.id] ? `${f.id}-error` : undefined}
                      className={inputClass(errors[f.id])}
                    />
                    {errors[f.id] ? (
                      <p
                        id={`${f.id}-error`}
                        className="mt-1.5 font-mono text-[10px] text-destructive"
                      >
                        {errors[f.id]}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>

              <div>
                <label htmlFor="message" className="hud-label mb-2 block">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="I'd love to hear about your idea or opportunity..."
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={inputClass(errors.message)}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 font-mono text-[10px] text-destructive">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* honeypot: hidden from users, filled only by bots */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                aria-hidden
                autoComplete="off"
                value={values.company}
                onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
                className="pointer-events-none sr-only"
              />

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary px-5 py-3 font-mono text-xs tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:shadow-[0_0_30px_-6px_var(--cyan)] disabled:opacity-60"
                >
                  {state === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden />
                  )}
                  {state === "sending" ? "TRANSMITTING…" : "TRANSMIT MESSAGE"}
                </button>

                <p aria-live="polite" className="min-w-0 font-mono text-[11px]">
                  {state === "sent" ? (
                    <span className="inline-flex items-center gap-2 text-accent">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {feedback}
                    </span>
                  ) : state === "error" && feedback ? (
                    <span className="inline-flex items-center gap-2 text-destructive">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> {feedback}
                    </span>
                  ) : null}
                </p>
              </div>
            </form>
          </GlassCard>
        </Reveal>

        <div className="grid gap-6">
          <Reveal from="up" scale delay={80}>
            <Scene3D className="max-w-sm" spin={3} caption="Secure channel — drag to rotate">
              <SecureChannelObject />
            </Scene3D>
          </Reveal>

          <Reveal from="up" scale delay={140}>
            <GlassCard tilt className="h-full p-6">
              <p className="hud-label text-primary">DIRECT CHANNELS</p>
              <ul className="mt-5 space-y-4">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-3 border-b border-border/70 pb-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <div className="min-w-0">
                      <p className="hud-label">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("mailto:") ? undefined : "_blank"}
                          rel="noreferrer"
                          className="block truncate font-mono text-xs text-foreground transition-colors hover:text-primary"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="truncate font-mono text-xs text-foreground">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-lg border border-accent/30 bg-accent/5 p-3">
                <p className="font-mono text-[10px] leading-relaxed tracking-[0.1em] text-accent">
                  CHANNEL STATUS: ONLINE · RESPONSE WINDOW: 24–48H
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
