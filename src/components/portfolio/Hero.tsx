import { ArrowRight, Download, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 bg-hero" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            {profile.location}
          </p>
          <h1 className="text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 font-display text-xl font-semibold sm:text-2xl">
            <span className="text-gradient">{profile.role}</span>
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="glow" size="lg">
              <a href="#projects">
                View My Projects <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            {profile.resumeUrl ? (
              <Button asChild variant="outline" size="lg">
                <a href={profile.resumeUrl} download>
                  <Download aria-hidden="true" /> Download Resume
                </a>
              </Button>
            ) : (
              <Button variant="outline" size="lg" disabled title="Resume will be available soon">
                <Download aria-hidden="true" /> Download Resume
              </Button>
            )}
            <Button asChild variant="outline" size="lg">
              <a href="#contact">
                <Mail aria-hidden="true" /> Contact Me
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
