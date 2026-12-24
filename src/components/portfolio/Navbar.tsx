import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { navLinks, profile } from "@/content/portfolio";

function ResumeButton({ className }: { className?: string }) {
  if (!profile.resumeUrl) return null;
  return (
    <Button asChild variant="highlight" className={`rounded-full px-5 ${className ?? ""}`}>
      <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
        Resume
      </a>
    </Button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-nav">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          className="font-display text-xl font-bold text-foreground"
        >
          Sangram<span className="text-highlight">.</span>
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-highlight"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ResumeButton />
        </div>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-nav px-5 py-3 lg:hidden">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-sm font-medium text-muted-foreground hover:text-highlight"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ResumeButton className="my-3 w-full" />
        </div>
      )}
    </header>
  );
}
