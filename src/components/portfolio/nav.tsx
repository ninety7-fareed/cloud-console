import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certs" },
  { href: "#contact", label: "Contact" },
];

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-5">
      <nav className="mx-auto flex max-w-5xl items-center justify-between h-12 px-2 md:px-3 rounded-full border border-black/10 bg-white/75 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <a href="#home" className="flex items-center gap-2 pl-1 text-[15px] font-semibold tracking-tight text-foreground">
          <img
            src="/fareed.jpg"
            alt=""
            className="size-8 rounded-full object-cover object-center bg-white"
          />
          Fareed
        </a>

        <ul className="hidden lg:flex items-center gap-1 text-[13px]">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  active === l.href.slice(1)
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center">
          <button
            onClick={onOpenPalette}
            className="hidden md:inline-flex items-center rounded-full px-3 py-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Open search"
          >
            Search
          </button>
          <button
            className="lg:hidden grid place-items-center size-9 rounded-full text-foreground"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden mx-auto mt-2 max-w-5xl rounded-3xl border border-black/10 bg-white/95 p-2 shadow-xl backdrop-blur-xl">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-[16px] text-foreground hover:bg-muted"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
