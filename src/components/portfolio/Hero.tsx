import { ArrowRight, FileText, Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile, project, skillGroups } from "@/content/portfolio";

// A decorative editor window built from the real profile content.
function CodeCard() {
  const key = "text-highlight";
  const str = "text-foreground";
  const dim = "text-muted-foreground";
  const stack = (skillGroups[0]?.items ?? []).slice(0, 3);
  const lines: Array<[string, string]> = [
    ["role", `"${profile.role}"`],
    ["location", `"${profile.location}"`],
    ["focus", `["Frontend", "Backend", "Full Stack"]`],
    ["stack", `[${stack.map((s) => `"${s}"`).join(", ")}]`],
    ["project", `"${project.name}"`],
  ];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-3xl border border-border bg-card shadow-card"
    >
      <div className="flex items-center gap-2 border-b border-border bg-nav px-5 py-3.5">
        <span className="size-3 rounded-full bg-destructive" />
        <span className="size-3 rounded-full bg-highlight" />
        <span className="size-3 rounded-full bg-primary" />
        <span className={`ml-3 font-mono text-xs ${dim}`}>sangram.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:p-7 sm:text-sm sm:leading-8">
        <code>
          <span className="text-ring">const</span> <span className={str}>sangram</span>{" "}
          <span className={dim}>=</span> <span className={dim}>{"{"}</span>
          {"\n"}
          {lines.map(([k, v]) => (
            <span key={k}>
              {"  "}
              <span className={key}>{k}</span>
              <span className={dim}>: </span>
              <span className={str}>{v}</span>
              <span className={dim}>,</span>
              {"\n"}
            </span>
          ))}
          <span className={dim}>{"};"}</span>
        </code>
      </pre>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:py-32">
        <div className="min-w-0 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
          <p className="mb-6 inline-flex rounded-full border border-highlight/40 bg-highlight/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-highlight">
            {profile.badge}
          </p>
          <h1 className="text-4xl leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
            Hi, I'm {profile.name}.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.introLead}
            <span className="font-semibold text-highlight">{profile.introHighlight}</span>
            {profile.introRest}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="glow" size="lg">
              <a href="#projects">
                View My Projects <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            {profile.github && (
              <Button asChild variant="outline" size="lg">
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" /> View GitHub
                </a>
              </Button>
            )}
            {profile.resumeUrl && (
              <Button asChild variant="outline" size="lg">
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText aria-hidden="true" /> Resume
                </a>
              </Button>
            )}
          </div>
        </div>
        <div className="min-w-0 animate-in fade-in duration-1000 motion-reduce:animate-none">
          <CodeCard />
        </div>
      </div>
    </section>
  );
}
