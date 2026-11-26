import { useMemo, useState } from "react";
import { SectionTitle } from "./about-skills";
import { ArrowUpRight } from "lucide-react";

type SortMode = "relevance" | "newest" | "oldest";

type LogEntry = {
  id: string;
  year: string;
  level: string;
  tag: string;
  title: string;
  body: string;
  relevance: number;
};

const logSource = [
  {
    id: "meriplex",
    year: "2024",
    level: "INFO",
    tag: "career",
    title: "Hybrid Cloud System Analyst, Meriplex",
    body: "Aug 2024 to present. Built an Azure AI Foundry workflow that runs Active Directory tasks from natural language, cutting account-access restoration time by more than 80%. Operate Azure, AWS, AVD, VMware, and Windows Server across 300+ endpoints, and moved FortiGate SSL VPN authentication to Entra ID SAML SSO.",
  },
  {
    id: "stevenson",
    year: "2023",
    level: "INFO",
    tag: "career",
    title: "IT Analyst, Stevenson & Sons",
    body: "Jan 2023 to Aug 2024, contract. Migrated 200+ users to Entra ID and Microsoft cloud services with centralized MFA. Standardized endpoints with Intune, Defender, BitLocker, SCCM, and Group Policy, and debugged Dockerized Python services on Kubernetes.",
  },
  {
    id: "home-depot",
    year: "2022",
    level: "INFO",
    tag: "career",
    title: "IT Support Associate, The Home Depot",
    body: "May 2022 to Jan 2023. Resolved Tier 1 and Tier 2 hardware, software, and network incidents across 20+ endpoints a week.",
  },
  {
    id: "uh",
    year: "2027",
    level: "INFO",
    tag: "edu",
    title: "B.S. Computer Information Systems, University of Houston",
    body: "Expected 2027. GPA 3.2.",
  },
  {
    id: "hcc",
    year: "2024",
    level: "OK",
    tag: "edu",
    title: "A.S. Computer Information Systems, Houston Community College",
    body: "Completed in 2024.",
  },
  {
    id: "cyberforce",
    year: "2025",
    level: "INFO",
    tag: "lab",
    title: "DOE CyberForce, Blue Team",
    body: "Nov 2025. IT and OT threat detection and incident response.",
  },
  {
    id: "aws-student-builder",
    year: "2026",
    level: "INFO",
    tag: "lab",
    title: "AWS Student Builder Group at UH",
    body: "Technical team member and speaker, Mar 2026 to present.",
  },
] as const;

const logs: LogEntry[] = logSource.map((log, relevance) => ({ ...log, relevance }));

const sortOptions: { value: SortMode; label: string }[] = [
  { value: "relevance", label: "relevance" },
  { value: "newest", label: "newest" },
  { value: "oldest", label: "oldest" },
];

function sortLogs(entries: LogEntry[], mode: SortMode): LogEntry[] {
  const copy = [...entries];
  if (mode === "newest") {
    return copy.sort((a, b) => Number(b.year) - Number(a.year) || a.relevance - b.relevance);
  }
  if (mode === "oldest") {
    return copy.sort((a, b) => Number(a.year) - Number(b.year) || a.relevance - b.relevance);
  }
  return copy.sort((a, b) => a.relevance - b.relevance);
}

const sortSubtext: Record<SortMode, string> = {
  relevance: "Ordered by how much each step shaped the work I do now.",
  newest: "Newest first.",
  oldest: "Oldest first.",
};

export function Experience() {
  const [sort, setSort] = useState<SortMode>("relevance");
  const sortedLogs = useMemo(() => sortLogs(logs, sort), [sort]);

  return (
    <section id="experience" className="px-5 md:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Experience" sub={sortSubtext[sort]} />
        <div className="mb-8 inline-flex rounded-full border border-black/10 bg-white/70 p-1 text-sm">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setSort(option.value)}
              aria-pressed={sort === option.value}
              className={`rounded-full px-3.5 py-1.5 capitalize transition-colors ${
                sort === option.value ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <ul className="grid gap-3">
          {sortedLogs.map((l) => (
            <li key={l.id} className="rounded-[28px] border border-black/10 bg-white/70 px-6 py-6 md:px-8 grid md:grid-cols-[7rem_1fr] gap-2 md:gap-8">
              <div className="text-3xl text-foreground">{l.year}</div>
              <div>
                <h3 className="text-2xl text-foreground">{l.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground max-w-2xl">{l.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const certs = [
  {
    code: "AZ-104",
    title: "Microsoft Azure Administrator",
    issuer: "Microsoft",
    year: "Exp. Sep 2027",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/mekisola/42C951AD560EF4DB?sharingId=47271D0C36467DD2",
    image: "/az-104.jpg",
    imageAlt: "Microsoft Certified Azure Administrator Associate certificate, earned September 15, 2026, expires September 16, 2027.",
  },
  {
    code: "SAA-C03",
    title: "AWS Solutions Architect Associate",
    issuer: "AWS",
    year: "Exp. May 2029",
    link: "https://www.credly.com/badges/040e3d60-2534-47ff-8905-86c130b69775/public_url",
    image: "/saa-c03.jpg",
    imageAlt: "AWS Certified Solutions Architect Associate certificate, issued May 5, 2026, expires May 5, 2029.",
  },
  {
    code: "AZ-900",
    title: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    year: "Current",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/mekisola/9B7647786984FE3D?sharingId=47271D0C36467DD2",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="px-5 md:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Certifications" sub="Credentials I keep current." />
        <div className="grid sm:grid-cols-2 gap-4">
          {certs.map((c) => (
            <a
              key={c.code}
              href={c.link}
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-[28px] border border-black/10 bg-white/75 transition-transform duration-300 hover:-translate-y-0.5"
            >
              {"image" in c && c.image ? (
                <img src={c.image} alt={c.imageAlt} className="w-full h-auto" />
              ) : null}
              <div className="p-7">
              <div className="text-sm text-muted-foreground">{c.issuer} · {c.year}</div>
              <h3 className="mt-3 text-3xl text-foreground">{c.code}</h3>
              <p className="mt-2 text-[16px] text-foreground/80">{c.title}</p>
              <div className="mt-6 inline-flex items-center gap-1 text-sm text-foreground">
                View credential
                <ArrowUpRight className="size-3.5" />
              </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
