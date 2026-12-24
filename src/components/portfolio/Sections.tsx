import { Briefcase, CheckCircle2, Clock, ExternalLink, Github, GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { about, aboutFacts, learningLog, project, skillGroups } from "@/content/portfolio";

import { Card, Reveal, Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="About Me" tone="light">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal className="min-w-0 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.08} className="min-w-0">
          <Card className="hover:translate-y-0">
            <dl className="space-y-5">
              {aboutFacts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
                    {f.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-foreground">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Featured Project">
      <Reveal>
        <Card className="hover:translate-y-0 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <h3 className="text-2xl text-foreground sm:text-3xl">{project.name}</h3>
              <p className="mt-2 font-medium text-brand">{project.tagline}</p>
              <p className="mt-5 leading-relaxed text-muted-foreground">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-border bg-surface px-3.5 py-1 text-sm text-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.repoUrl && (
                  <Button asChild variant="glow" size="lg">
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      <Github aria-hidden="true" /> View on GitHub
                    </a>
                  </Button>
                )}
                {project.liveUrl && (
                  <Button asChild variant="outline" size="lg">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink aria-hidden="true" /> Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
            <div className="min-w-0 space-y-8">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-brand">
                  <CheckCircle2 className="size-4" aria-hidden="true" /> Built and working
                </h4>
                <ul className="mt-4 grid gap-3">
                  {project.built.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground"
                    >
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-highlight"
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
                      className="rounded-full border border-dashed border-border px-3.5 py-1.5 text-sm text-muted-foreground"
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

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="My Toolbox" tone="light">
      <div className="grid gap-6 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06}>
            <Card className="h-full border-transparent shadow-none sm:p-9">
              <h3 className="text-xl text-foreground sm:text-2xl">{g.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function LearningLog() {
  return (
    <Section id="learning-log" eyebrow="Learning Log" title="My Journey So Far">
      <ol className="relative max-w-4xl space-y-5 border-l border-border pl-8">
        {learningLog.map((e, i) => {
          const Icon = e.kind === "Work" ? Briefcase : GraduationCap;
          return (
            <Reveal key={e.title} delay={Math.min(i, 4) * 0.05}>
              <li className="relative list-none">
                <span
                  className="absolute -left-[2.45rem] top-8 size-3.5 rounded-full border-2 border-highlight bg-background"
                  aria-hidden="true"
                />
                <Card className="hover:translate-y-0">
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-highlight">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                        {e.kind}
                        {e.period && ` · ${e.period}`}
                      </p>
                      <h3 className="mt-1.5 text-lg text-foreground sm:text-xl">{e.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{e.place}</p>
                      {e.note && (
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                          {e.note}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              </li>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
