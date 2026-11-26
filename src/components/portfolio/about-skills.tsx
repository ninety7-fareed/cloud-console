export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10 md:mb-14 max-w-2xl">
      <h2 className="text-4xl md:text-6xl text-foreground">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{sub}</p>}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="px-5 md:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="About" sub="AI-native IT work across cloud platforms, automation, and secure delivery." />
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5 text-[18px] leading-[1.7] text-[#1d1d1f]/90">
            <p>
              I have 4+ years operating enterprise cloud platforms, automating workflows, and delivering secure systems on Azure and AWS. I pair Python and PowerShell with Copilot-assisted development, infrastructure as code, and hands-on serverless AI.
            </p>
            <p>
              At Meriplex I am a Hybrid Cloud System Analyst. I run Azure, AWS, Azure Virtual Desktop, VMware, and Windows Server across 300+ endpoints, and I built an agentic workflow that restores Active Directory access from a plain-language request.
            </p>
            <p>
              I am finishing a B.S. in Computer Information Systems at the University of Houston, expected 2027, with a 3.2 GPA. I hold the AWS Solutions Architect Associate and Azure Administrator certifications.
            </p>
            <p>
              Off the clock I like cars and love working on them. I cook sometimes, and I am a huge Chelsea FC fan.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <img
              src="/fareed.jpg"
              alt="Cartoon portrait of Mohammed-Fareed Ekisola"
              className="w-full rounded-[28px] border border-black/10 bg-white object-cover object-center aspect-square"
            />
            <dl className="grid grid-cols-2 gap-3 text-[15px]">
            {[
              ["Focus", "Cloud platforms and AI"],
              ["Role", "Hybrid Cloud System Analyst"],
              ["School", "B.S. CIS, expected 2027"],
              ["Base", "Houston, TX"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-3xl border border-black/10 bg-white/70 p-5">
                <dt className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">{k}</dt>
                <dd className="mt-3 text-lg leading-snug text-foreground">{v}</dd>
              </div>
            ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  { name: "Cloud and delivery", items: ["Azure", "AWS", "Terraform", "GitHub Actions", "CI/CD", "Azure Virtual Desktop"] },
  { name: "AI and software", items: ["Python", "PowerShell", "Microsoft Copilot", "AWS Bedrock", "Lambda", "API Gateway"] },
  { name: "Security", items: ["Entra ID", "Active Directory", "Microsoft 365", "Intune", "SAML SSO", "MFA"] },
  { name: "Enterprise technology", items: ["Windows Server", "Linux", "Docker", "Kubernetes", "VMware", "FortiGate"] },
  { name: "Service reliability", items: ["CloudWatch", "LogicMonitor", "PRTG", "Incident response", "ITIL", "Agile"] },
];

export function Skills() {
  return (
    <section id="skills" className="px-5 md:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Skills" sub="Cloud delivery, AI engineering, and the platforms underneath them." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {skillGroups.map((g, i) => (
            <div
              key={g.name}
              className={
                i === 0
                  ? "rounded-[28px] bg-[#111113] p-7 text-white sm:col-span-2 lg:col-span-1 lg:row-span-2"
                  : "rounded-[28px] border border-black/10 bg-white/75 p-7"
              }
            >
              <h3 className="text-2xl">{g.name}</h3>
              <p className={i === 0 ? "mt-4 text-[15px] leading-relaxed text-white/70" : "mt-4 text-[15px] leading-relaxed text-muted-foreground"}>
                {g.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
