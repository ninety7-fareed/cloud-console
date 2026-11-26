export function MatrixBackground() {
  return null;
}

export function TerminalChrome({
  title = "fareed@cloud: ~",
  children,
  className = "",
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`glass-terminal scanlines rounded-xl overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-[color:var(--color-border)] px-4 py-2.5 bg-muted">
        <span className="size-3 rounded-full bg-[oklch(0.82_0_0)]" aria-hidden />
        <span className="size-3 rounded-full bg-[oklch(0.72_0_0)]" aria-hidden />
        <span className="size-3 rounded-full bg-[oklch(0.62_0_0)]" aria-hidden />
        <div className="mx-auto font-mono text-xs text-muted-foreground select-none">{title}</div>
      </div>
      <div className="font-mono text-sm md:text-[15px] leading-[1.6] p-5 md:p-7">{children}</div>
    </div>
  );
}

export function Prompt({ user = "fareed", host = "cloud", cwd = "~" }: { user?: string; host?: string; cwd?: string }) {
  return (
    <span className="select-none">
      <span className="text-[color:var(--color-neon-green)]">{user}@{host}</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-[color:var(--color-neon-cyan)]">{cwd}</span>
      <span className="text-muted-foreground">$ </span>
    </span>
  );
}

