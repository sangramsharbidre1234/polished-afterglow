import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/portfolio";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

import { Card, Reveal, Section } from "./Section";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function Contact() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const mutation = useMutation({ mutationFn: send });

  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: "GitHub", value: `@${profile.githubUsername}`, href: profile.github, icon: Github },
    { label: "LinkedIn", value: "View profile", href: profile.linkedin, icon: Linkedin },
  ].filter((l) => l.href && l.href !== "mailto:");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      trap: String(fd.get("company") ?? ""),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message")
          next[key] ??= issue.message;
      }
      setErrors(next);
      setSent(false);
      return;
    }
    setErrors({});
    setSent(false);
    if (mutation.isPending) return;
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => {
          if (res.ok) {
            setSent(true);
            form.reset();
            toast.success("Message sent. Thank you!");
          } else {
            toast.error(
              `Your message could not be saved on our side. Please try again in a minute, or email ${profile.email} directly.`,
            );
          }
        },
        onError: () =>
          toast.error(
            "The message did not reach the server. Check your internet connection and try again.",
          ),
      },
    );
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let's Work Together" tone="light">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Reveal className="min-w-0">
          <p className="max-w-md leading-relaxed text-muted-foreground">
            Have a role, a project or a question? Send a message and I'll get back to you.
          </p>
          <ul className="mt-8 space-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/50"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-surface text-primary">
                    <l.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                      {l.label}
                    </span>
                    <span className="block truncate text-sm font-medium text-foreground group-hover:text-primary">
                      {l.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <Card className="hover:translate-y-0">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="h-11 bg-background"
                  />
                  {errors.name && (
                    <p id="name-error" className="text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="h-11 bg-background"
                  />
                  {errors.email && (
                    <p id="email-error" className="text-sm text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className="h-11 bg-background"
                />
                {errors.subject && (
                  <p id="subject-error" className="text-sm text-destructive">
                    {errors.subject}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={6}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="bg-background"
                />
                {errors.message && (
                  <p id="message-error" className="text-sm text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" variant="glow" size="lg" disabled={mutation.isPending}>
                  <Send aria-hidden="true" />
                  {mutation.isPending ? "Sending…" : "Send Message"}
                </Button>
                {sent && (
                  <p role="status" className="text-sm font-medium text-primary">
                    Thanks — your message has been received.
                  </p>
                )}
              </div>
            </form>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  const links = [
    { label: "GitHub", href: profile.github, icon: Github },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: "Email", href: profile.email ? `mailto:${profile.email}` : "", icon: Mail },
  ].filter((l) => l.href);
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-bold text-foreground">{profile.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {profile.role} | {profile.location}
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-highlight hover:text-highlight"
                >
                  <l.icon className="size-4" aria-hidden="true" /> {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a href="#top" className="transition-colors hover:text-highlight">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
