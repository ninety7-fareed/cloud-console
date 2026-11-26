import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { MatrixBackground } from "@/components/portfolio/terminal";
import { Nav } from "@/components/portfolio/nav";
import { Hero } from "@/components/portfolio/hero";
import { About, Skills } from "@/components/portfolio/about-skills";
import { Projects } from "@/components/portfolio/projects";
import { Experience, Certifications } from "@/components/portfolio/experience-certs";
import { Contact, Footer } from "@/components/portfolio/contact-footer";
import { CommandPalette } from "@/components/portfolio/command-palette";
import { FareedAi } from "@/components/portfolio/fareed-ai";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohammed-Fareed Ekisola | Digital Engineering" },
      { name: "description", content: "Digital engineering across cloud platforms, AI applications, Python, and automation. Houston, TX." },
      { property: "og:title", content: "Mohammed-Fareed Ekisola | Digital Engineering" },
      { property: "og:description", content: "Cloud platforms, AI applications, Python, and automation. Houston, TX." },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  return (
    <main className="relative min-h-screen text-foreground">
      <MatrixBackground />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <FareedAi />
      <Toaster theme="light" />
    </main>
  );
}
