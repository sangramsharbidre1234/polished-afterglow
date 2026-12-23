import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import { Contact, Footer } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import {
  About,
  Education,
  Experience,
  GithubSection,
  Projects,
  Skills,
} from "@/components/portfolio/Sections";

const title = "Sangram Sharbidre — Software Engineer | React.js Developer";
const description =
  "Portfolio of Sangram Sharbidre, a Software Engineer and React.js Developer in Mumbai building frontend, backend and full stack web applications.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <GithubSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
