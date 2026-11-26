import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { SectionTitle } from "./about-skills";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("All fields are required.");
      return;
    }
    setSending(true);
    try {
      const formData = new FormData();
      formData.append("access_key", "9483ddaa-541e-4d09-a722-1e678637946f");
      formData.append("name", name);
      formData.append("email", email);
      formData.append("message", message);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Message sent. I'll reply within 1-2 days.");
        setName(""); setEmail(""); setMessage("");
      } else {
        toast.error(data.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="px-5 md:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle title="Contact" sub="A note is enough. I reply within a day or two." />

        <div className="grid lg:grid-cols-12 gap-12">
          <form onSubmit={onSubmit} className="lg:col-span-7 space-y-5">
            <Field
              label="Name"
              value={name}
              onChange={setName}
              placeholder="Ada Lovelace"
              autoComplete="name"
            />
            <Field
              label="Email"
              value={email}
              onChange={setEmail}
              placeholder="ada@analyticalengine.io"
              type="email"
              autoComplete="email"
            />
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                placeholder="What would you like to talk about?"
                className="w-full rounded-2xl bg-muted border-0 outline-none px-4 py-3 text-[16px] text-foreground placeholder:text-muted-foreground/70 resize-none focus:ring-2 focus:ring-foreground/15"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-sm text-background hover:bg-foreground/85 disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send"}
            </button>
          </form>

          <aside className="lg:col-span-5 rounded-[28px] bg-[#111113] p-7 text-white">
            <p className="text-[12px] uppercase tracking-[0.16em] text-white/50">Find me</p>
            <p className="mt-3 text-3xl leading-tight">Houston, and anywhere the work is.</p>
            <div className="mt-8 grid gap-5">
              <ContactRow icon={Mail} label="Email" value="fareedekisola@outlook.com" href="mailto:fareedekisola@outlook.com" />
              <ContactRow icon={Phone} label="Phone" value="346-433-1697" href="tel:3464331697" />
              <ContactRow icon={Github} label="GitHub" value="ninety7-fareed" href="https://github.com/ninety7-fareed/" />
              <ContactRow icon={Linkedin} label="LinkedIn" value="fareed97" href="https://linkedin.com/in/fareed97/" />
              <ContactRow icon={MapPin} label="Location" value="Houston, TX" />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, value, onChange, placeholder, type = "text", autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="block text-sm text-muted-foreground mb-2">{label}</label>
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl bg-muted border-0 outline-none px-4 py-3 text-[16px] text-foreground placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-foreground/15"
      />
    </div>
  );
}

function ContactRow({
  icon: Icon, label, value, href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const Inner = (
    <div className="group border-t border-white/15 pt-4">
      <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-white/50">
        <Icon className="size-3.5" />
        {label}
      </div>
      <div className="mt-1 text-white group-hover:underline underline-offset-4">{value}</div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {Inner}
    </a>
  ) : Inner;
}

export function Footer() {
  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto max-w-5xl px-5 md:px-8 py-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Mohammed-Fareed Ekisola · Houston
      </div>
    </footer>
  );
}
