import {
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Server,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  about,
  education,
  experience,
  profile,
  project,
  repositories,
  skillGroups,
} from "@/content/portfolio";

import { Card, Reveal, Section } from "./Section";

const skillIcons = [Code2, Server, Database, Wrench];

export function About() {
  return (
    <Section id="about" eyebrow="About" title="About Me">
      <Reveal className="max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
        {about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Reveal>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technical Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g, i) => {
          const Icon = skillIcons[i] ?? Code2;
          return (
            <Reveal key={g.title} delay={i * 0.06}>
              <Card className="h-full">
                <div className="mb-5 inline-flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg text-foreground">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-background px-3 py-1 text-sm text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Featured Project">
      <Reveal>
        <Card className="relative overflow-hidden p-0">
          <div className="h-1 w-full bg-accent-gradient" aria-hidden="true" />
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <h3 className="text-2xl text-foreground sm:text-3xl">{project.name}</h3>
              <p className="mt-2 font-medium text-primary">{project.tagline}</p>
              <p className="mt-5 leading-relaxed text-muted-foreground">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-border bg-background px-3 py-1 text-sm text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild variant="glow" size="lg">
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    <Github aria-hidden="true" /> View on GitHub
                  </a>
                </Button>
              </div>
            </div>
            <div className="min-w-0 space-y-8">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-primary">
                  <CheckCircle2 className="size-4" aria-hidden="true" /> Built and working
                </h4>
                <ul className="mt-4 grid gap-3">
                  {project.built.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground"
                    >
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  <Clock className="size-4" aria-hidden="true" /> Planned
                </h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.planned.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-dashed border-border px-3 py-1.5 text-sm text-muted-foreground"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Work Experience">
      <ol className="grid gap-5 md:grid-cols-3">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.06}>
            <li className="h-full list-none">
              <Card className="h-full">
                <div className="mb-5 inline-flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                  <Briefcase className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg text-foreground">{e.role}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{e.company}</p>
                {e.period && (
                  <p className="mt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {e.period}
                  </p>
                )}
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{e.summary}</p>
              </Card>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education">
      <ol className="relative max-w-3xl space-y-5 border-l border-border pl-8">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.05}>
            <li className="relative list-none">
              <span
                className="absolute -left-[2.6rem] top-5 inline-flex size-5 items-center justify-center rounded-full border border-primary/60 bg-background"
                aria-hidden="true"
              >
                <span className="size-1.5 rounded-full bg-primary" />
              </span>
              <Card className="flex items-center gap-4 p-5">
                <GraduationCap className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-base text-foreground sm:text-lg">{e.title}</h3>
                  <p className="text-sm text-muted-foreground">{e.detail}</p>
                </div>
              </Card>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function GithubSection() {
  return (
    <Section id="github" eyebrow="GitHub" title="Code on GitHub">
      <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xl text-muted-foreground">
          Public repositories from my GitHub profile. Visit the profile for the latest activity.
        </p>
        <Button asChild variant="outline" size="lg">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <Github aria-hidden="true" /> @{profile.githubUsername}
          </a>
        </Button>
      </Reveal>
      <ul className="grid gap-5 md:grid-cols-3">
        {repositories.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.06}>
            <li className="h-full list-none">
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-2xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="flex h-full flex-col">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <h3 className="truncate text-base text-foreground group-hover:text-primary">
                      {r.name}
                    </h3>
                    <ExternalLink
                      className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  {r.description && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {r.description}
                    </p>
                  )}
                  {r.language && (
                    <p className="mt-auto flex items-center gap-2 pt-5 text-xs text-muted-foreground">
                      <span className="size-2 rounded-full bg-purple" aria-hidden="true" />
                      {r.language}
                    </p>
                  )}
                </Card>
              </a>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
