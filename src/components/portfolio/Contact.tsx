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

type Errors = Partial<Record<"name" | "email" | "message", string>>;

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
      message: String(fd.get("message") ?? ""),
      trap: String(fd.get("company") ?? ""),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "message") next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => {
          if (res.ok) {
            setSent(true);
            form.reset();
            toast.success("Message sent. Thank you!");
          } else {
            toast.error("Your message could not be sent. Please try again.");
          }
        },
        onError: () => toast.error("Your message could not be sent. Please try again."),
      },
    );
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let's Work Together">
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
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/50"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-lg bg-surface text-primary">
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
          <Card className="p-6 sm:p-8">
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
                  <p role="status" className="text-sm text-primary">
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
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-muted-foreground sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="transition-colors hover:text-primary">
          Back to top
        </a>
      </div>
    </footer>
  );
}
