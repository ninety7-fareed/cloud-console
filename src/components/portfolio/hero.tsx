import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RESUME_URL } from "@/lib/resume";
import { cn } from "@/lib/utils";

type LinkKind = "site" | "github" | "credential";

type UpdateLink = {
  href: string;
  label: string;
  kind: LinkKind;
};

type Update = {
  date: string;
  kind: "Project" | "Cert" | "Ship";
  title: string;
  excerpt: string;
  details: string;
  highlights: string[];
  tags: string[];
  image?: string;
  imageAlt?: string;
  showOnCard?: boolean;
  links?: UpdateLink[];
};

const updates: Update[] = [
  {
    date: "2024 to present",
    kind: "Ship",
    title: "Agentic AI for AD operations",
    excerpt:
      "An Azure AI Foundry workflow that runs Active Directory tasks from natural language, with human approval and audit logs. Account-access restoration is more than 80% faster.",
    details:
      "ADPilot is an agent for Active Directory. Web chat and Slack reach a Python agent on a Windows service. The agent authenticates with Entra ID, calls an Azure AI Foundry model, and runs PowerShell tools against a scoped test OU. Unlocks wait for a person to approve them. Each run is audited, and the result is checked.",
    highlights: [
      "Search users, check status, and unlock accounts from plain language",
      "Human approval required before an unlock",
      "Scoped PowerShell access to Active Directory",
      "Audit logging and result verification",
      "Account-access restoration is more than 80% faster",
    ],
    tags: ["Azure AI Foundry", "Python", "PowerShell"],
    showOnCard: true,
    image: "/adpilot.jpg",
    imageAlt:
      "ADPilot. Agentic AI for Active Directory. Web chat and Slack reach a Python agent, which uses Entra ID and Azure AI Foundry, requires human approval before unlocks, and runs PowerShell against Active Directory.",
    links: [
      { href: "https://github.com/ninety7-fareed/agenticai-ad-ops", label: "GitHub", kind: "github" },
    ],
  },
  {
    date: "2026",
    kind: "Project",
    title: "fareed.cloud, portfolio and AI twin",
    excerpt:
      "Cloud portfolio on Azure with Terraform and GitHub Actions, plus a serverless assistant on Amazon Bedrock, Lambda, and API Gateway.",
    details:
      "This site, provisioned with Terraform and released through GitHub Actions, plus a serverless assistant on Amazon Bedrock, Python, Lambda, and API Gateway. The assistant handles 100+ requests a day with guardrails, rate limits, and CloudWatch.",
    highlights: [
      "Repeatable infrastructure and automated CI/CD releases",
      "Azure Static Web Apps serves the site. Chat goes through API Gateway to Lambda.",
      "Bedrock writes the reply from knowledge in S3, with a prompt injection filter",
      "DynamoDB limits chat to 10 requests per 60 seconds",
    ],
    tags: ["Azure", "Terraform", "Bedrock"],
    showOnCard: true,
    image: "/fareed-cloud.jpg",
    imageAlt:
      "fareed.cloud architecture. The browser loads the portfolio from Azure Static Web Apps. Chat is a POST to API Gateway, then a Python Lambda that calls Amazon Bedrock, reads the knowledge store in S3, and checks a DynamoDB rate limit of 10 requests per 60 seconds.",
    links: [
      { href: "https://fareed.cloud", label: "Website", kind: "site" },
      { href: "https://github.com/ninety7-fareed/cloud-console", label: "GitHub", kind: "github" },
    ],
  },
  {
    date: "Exp. May 2029",
    kind: "Cert",
    title: "AWS Solutions Architect Associate",
    excerpt: "SAA-C03. Architecture, security, and cost on AWS.",
    details:
      "AWS Certified Solutions Architect Associate. The credential covers architecture, security, and cost on AWS. Issued May 5, 2026. Expires May 5, 2029.",
    highlights: ["SAA-C03", "Validate at aws.amazon.com/verification"],
    tags: ["AWS", "SAA-C03"],
    showOnCard: true,
    image: "/saa-c03.jpg",
    imageAlt: "AWS Certified Solutions Architect Associate certificate, issued May 5, 2026, expires May 5, 2029.",
    links: [
      {
        href: "https://www.credly.com/badges/040e3d60-2534-47ff-8905-86c130b69775/public_url",
        label: "Credential",
        kind: "credential",
      },
    ],
  },
  {
    date: "2024 to present",
    kind: "Ship",
    title: "FortiGate VPN moved to Entra ID",
    excerpt:
      "Migrated SSL VPN authentication to Entra ID SAML SSO, with centralized MFA.",
    details:
      "Moved FortiGate SSL VPN off local accounts and onto Microsoft Entra ID. Users sign in with SAML single sign-on, and MFA is enforced in one place.",
    highlights: [
      "SAML single sign-on through Entra ID",
      "Centralized MFA for VPN access",
    ],
    tags: ["Entra ID", "SAML", "FortiGate"],
    showOnCard: true,
    image: "/fortigate-vpn.jpg",
    imageAlt:
      "FortiGate SSL VPN architecture. A remote user signs in through Microsoft Entra ID, the FortiGate 40F accepts the SAML response, and VPN traffic reaches the home lab switch and VLANs.",
  },
];

const [featured, ...rest] = updates;

export function Hero() {
  const [open, setOpen] = useState<Update | null>(null);

  return (
    <section id="home" className="pt-28 md:pt-32 pb-8 px-5 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Digital Engineering
        </p>
        <h1 className="mt-4 max-w-5xl text-[3.1rem] sm:text-7xl md:text-[5.5rem] leading-[0.92] text-foreground">
          Mohammed-Fareed Ekisola
        </h1>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Cloud platforms, AI applications, and automation across Azure and AWS. Python, PowerShell, and infrastructure as code.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-sm text-background hover:bg-foreground/85 transition-colors"
            >
              View projects
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-black/10 bg-white/70 px-5 py-2.5 text-sm text-foreground hover:bg-white transition-colors"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-3 py-2.5 text-sm text-foreground hover:underline underline-offset-4"
            >
              Contact
            </a>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">Houston · 4+ years · Azure, AWS, and Python</p>

        <div className="mt-14 grid gap-3 lg:grid-cols-12">
          <UpdateCard update={featured} featured onOpen={() => setOpen(featured)} />
          <div className="grid gap-3 content-start lg:col-span-5">
            {rest.map((update) => (
              <UpdateCard key={update.title} update={update} onOpen={() => setOpen(update)} />
            ))}
          </div>
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-2xl sm:rounded-3xl [clip-path:inset(0_round_1.5rem)]">
          {open && (
            <div className="max-h-[85vh] overflow-y-auto p-8">
              <UpdateDetails update={open} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function UpdateCard({
  update,
  featured = false,
  onOpen,
}: {
  update: Update;
  featured?: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      id={featured ? "adpilot" : undefined}
      className={cn(
        "text-left",
        "group relative flex flex-col overflow-hidden rounded-[28px] p-6 transition-transform duration-300 hover:-translate-y-0.5",
        featured
          ? "scroll-mt-24 self-start bg-[#111113] text-white lg:col-span-7"
          : "bg-white/80 border border-black/10",
      )}
    >
      {featured && (
        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-white/10 blur-3xl" />
      )}
      <div className="relative flex items-center justify-between text-[12px] uppercase tracking-[0.16em]">
        <span className={featured ? "text-white/60" : "text-muted-foreground"}>
          {update.date} · {update.kind}
        </span>
        <ArrowUpRight className={cn("size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5", featured ? "text-white" : "text-foreground")} />
      </div>
      <div className={cn("relative", featured ? "mt-8" : "mt-6")}>
        <h3 className={cn("leading-tight", featured ? "text-3xl md:text-4xl" : "text-xl")}>{update.title}</h3>
        <p className={cn("mt-3 leading-relaxed", featured ? "max-w-md text-white/70" : "text-sm text-muted-foreground")}>
          {update.excerpt}
        </p>
        <p className={cn("mt-4 text-sm", featured ? "text-white/50" : "text-muted-foreground")}>
          {update.tags.join(" · ")}
        </p>
        {update.showOnCard && update.image ? (
          <img src={update.image} alt={update.imageAlt ?? ""} className="mt-6 h-auto w-full rounded-2xl" />
        ) : null}
      </div>
    </button>
  );
}

function UpdateDetails({ update }: { update: Update }) {
  return (
    <div className="space-y-5">
      {update.image ? (
        <img src={update.image} alt={update.imageAlt ?? ""} className="h-auto w-full rounded-2xl" />
      ) : null}
      <DialogHeader className="space-y-2 text-left">
        <DialogTitle className="text-3xl font-medium">{update.title}</DialogTitle>
        <DialogDescription className="text-base text-muted-foreground">
          {update.date} · {update.kind}
        </DialogDescription>
      </DialogHeader>
      <p className="text-[17px] leading-relaxed text-foreground/90">{update.details}</p>
      <ul className="space-y-2 text-[15px] text-muted-foreground">
        {update.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">{update.tags.join(" · ")}</p>
      {update.links && update.links.length > 0 ? (
        <div className="flex flex-wrap gap-2 pt-1">
          {update.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm",
                link.kind === "github" ? "bg-muted text-foreground" : "bg-foreground text-background",
              )}
            >
              {link.kind === "github" ? <Github className="size-4" /> : <ExternalLink className="size-4" />}
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
