import { useState } from "react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./about-skills";

type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  imageCrop?: boolean;
};

const projects: Project[] = [
  {
    id: "fareed-cloud",
    name: "fareed.cloud",
    tagline: "Cloud portfolio and serverless AI twin",
    description:
      "This site, provisioned with Terraform and released through GitHub Actions, plus a serverless assistant on Amazon Bedrock, Python, Lambda, and API Gateway. The assistant handles 100+ requests a day with guardrails, rate limits, and CloudWatch.",
    tech: ["Azure", "AWS", "Terraform", "GitHub Actions", "Bedrock", "Lambda"],
    github: "https://github.com/ninety7-fareed/cloud-console",
    demo: "https://fareed.cloud",
    image: "/fareed-cloud.jpg",
    imageAlt:
      "fareed.cloud architecture. The browser loads the portfolio from Azure Static Web Apps. Chat is a POST to API Gateway, then a Python Lambda that calls Amazon Bedrock, reads the knowledge store in S3, and checks a DynamoDB rate limit of 10 requests per 60 seconds.",
    highlights: [
      "Repeatable infrastructure and automated CI/CD releases",
      "Azure Static Web Apps serves the site. Chat goes through API Gateway to Lambda.",
      "Bedrock writes the reply from knowledge in S3, with a prompt injection filter",
      "DynamoDB limits chat to 10 requests per 60 seconds",
    ],
  },
  {
    id: "parked-find-my-car",
    name: "parked-find-my-car",
    tagline: "iOS: save your parking spot and navigate back",
    description:
      "Parked helps you remember where you parked with one tap. Save your spot instantly, navigate back offline, and optionally attach photo evidence and parking history with Pro.",
    tech: ["Swift", "SwiftUI", "Core Location", "MapKit"],
    demo: "https://apps.apple.com/us/app/parked-find-my-car/id6758293180",
    image: "/parked.png",
    imageAlt: "Parked",
    imageCrop: true,
    highlights: [
      "One-tap parking spot save & return navigation",
      "Fully offline. All data stored locally on device",
      "Photo evidence & parking history (Pro)",
      "Privacy-first: no data collection",
    ],
  },
  {
    id: "azure-virtual-network-lab",
    name: "azure-virtual-network-lab",
    tagline: "Hub-and-spoke VNet lab with NSGs & VPN",
    description:
      "A practice lab simulating an enterprise Azure network: hub VNet, two spokes, peering, NSGs, Bastion, and a site-to-site VPN to an on-prem simulator.",
    tech: ["Azure", "VNet", "NSG", "Bastion", "VPN Gateway"],
    github: "https://github.com/",
    highlights: ["Hub-and-spoke topology", "NSG flow logs to Log Analytics", "Bicep + Terraform variants"],
  },
  {
    id: "hybrid-active-directory-home-lab",
    name: "hybrid-active-directory-home-lab",
    tagline: "Hybrid Windows Azure Active Directory lab with GPOs and PowerShell",
    description:
      "An Azure Active Directory environment for testing OU design, group policies, and bulk user provisioning with PowerShell scripts.",
    tech: ["Windows Server", "Azure Active Directory", "PowerShell", "Hyper-V"],
    github: "https://github.com/ninety7-fareed/MicrosoftEntraConnectSync/",
    highlights: ["Hybrid Azure Active Directory", "Custom GPOs for hardening", "Tiered admin model"],
  },
  {
    id: "campaign-live",
    name: "campaign-live",
    tagline: "Live fundraising tool for events",
    description:
      "Launched campaign.live (joincampaign.live) - a live event fundraising platform where attendees scan a QR code to donate via Apple Pay, Google Pay, or card, with donations displayed in real time on a big screen.",
    tech: ["React", "TypeScript", "Tailwind", "Supabase"],
    github: "https://github.com/",
    demo: "https://joincampaign.live/",
    image: "/campaign.jpg",
    imageAlt: "campaign.live homepage. Campaigns Made Easy, with scan, tap, display, and receive steps.",
    highlights: ["Live Event Fundraising", "Real-Time Display", "QR Code Donations", "Apple Pay / Google Pay / Stripe"],
  },
  {
    id: "quickpad-ai",
    name: "quickpad-ai",
    tagline: "AI-powered scratchpad for engineers",
    description:
      "Local-first notes app with AI summaries, command palette, and snippet templates tuned for systems and cloud work.",
    tech: ["React", "Vite", "AI Gateway", "IndexedDB"],
    github: "https://github.com/",
    demo: "https://example.com",
    highlights: ["⌘K command palette", "AI summarize / rewrite / explain", "Encrypted local storage"],
  },
];

function titleCase(slug: string) {
  return slug
    .split("-")
    .map((word) => (word.toLowerCase() === "ai" ? "AI" : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="px-5 md:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Projects" sub="Selected work. Open any piece for the details." />

        <div className="grid md:grid-cols-2 gap-3">
          {projects.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setOpen(p)}
              className="group flex h-full flex-col rounded-[28px] border border-black/10 bg-white/75 p-7 text-left transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.imageAlt ?? ""}
                  className={cn(
                    "mt-6 w-full rounded-2xl",
                    p.imageCrop ? "h-36 object-cover object-center" : "h-auto",
                  )}
                />
              ) : null}
              <h3 className={p.image ? "mt-6 text-3xl text-foreground" : "mt-10 text-3xl text-foreground"}>{titleCase(p.name)}</h3>
              <p className="mt-3 text-[16px] text-muted-foreground">{p.tagline}</p>
              <p className="mt-6 text-sm text-muted-foreground">{p.tech.slice(0, 4).join(" · ")}</p>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[85vh] max-w-xl overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-2xl sm:rounded-3xl [clip-path:inset(0_round_1.5rem)]">
          {open && (
            <div className="max-h-[85vh] space-y-5 overflow-y-auto p-8">
              {open.image ? (
                <img
                  src={open.image}
                  alt={open.imageAlt ?? ""}
                  className={cn(
                    "w-full rounded-2xl",
                    open.imageCrop ? "h-40 object-cover object-center" : "h-auto",
                  )}
                />
              ) : null}
              <DialogHeader className="space-y-2 text-left">
                <DialogTitle className="text-3xl font-medium">{open.name}</DialogTitle>
                <DialogDescription className="text-base text-muted-foreground">
                  {open.tagline}
                </DialogDescription>
              </DialogHeader>

              <p className="text-[17px] leading-relaxed text-foreground/90">{open.description}</p>

              <ul className="space-y-2 text-[15px] text-muted-foreground">
                {open.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <p className="text-sm text-muted-foreground">{open.tech.join(" · ")}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                {open.demo && (
                  <a
                    href={open.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm text-background"
                  >
                    <ExternalLink className="size-4" /> View
                  </a>
                )}
                {open.github && (
                  <a
                    href={open.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-foreground"
                  >
                    <Github className="size-4" /> Source
                  </a>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
