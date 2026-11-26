import { useEffect, useRef, useState } from "react";
import { Send, X, Minus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CHAT_API = "https://ydx8h5m055.execute-api.us-east-1.amazonaws.com/prod/chat";
const MAX_QUESTION_LENGTH = 500;
const MOBILE_MQ = "(max-width: 639px)";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ViewportBox = {
  top: number;
  height: number;
  keyboardOpen: boolean;
};

class FareedAiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

const STARTERS = [
  "Tell me about Fareed",
  "What certifications does he have?",
  "What's his cloud experience?",
];

function isMobileViewport() {
  return window.matchMedia(MOBILE_MQ).matches;
}

async function askFareedAi(question: string): Promise<string> {
  const res = await fetch(CHAT_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });

  if (res.status === 429) {
    throw new FareedAiError("Too many requests. Please try again in a few minutes.", 429);
  }

  if (!res.ok) {
    throw new FareedAiError(`Request failed (${res.status})`, res.status);
  }

  const data = (await res.json()) as { success?: boolean; answer?: string };
  if (!data.answer) {
    throw new FareedAiError("No response from Fareed AI");
  }

  return data.answer;
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-2", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <img
          src="/fareed.jpg"
          alt=""
          className="mt-0.5 size-7 shrink-0 rounded-full object-cover object-center bg-white"
        />
      )}
      <div
        className={cn(
          "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          isUser
            ? "bg-foreground text-background"
            : "bg-muted text-foreground/90",
        )}
      >
        {message.content.split("\n").map((line, i) => (
          <p key={i} className={i > 0 ? "mt-2" : undefined}>
            {line ? renderInline(line) : "\u00a0"}
          </p>
        ))}
      </div>
    </div>
  );
}

export function FareedAi() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hey, I'm Fareed AI. Ask me about Fareed's experience, skills, certifications, or projects.",
    },
  ]);
  const [viewportBox, setViewportBox] = useState<ViewportBox | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isMobileViewport()) setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (!isMobileViewport()) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) {
      setViewportBox(null);
      return;
    }

    const apply = () => {
      if (!isMobileViewport()) {
        setViewportBox(null);
        return;
      }
      const vv = window.visualViewport;
      const height = vv?.height ?? window.innerHeight;
      const top = vv?.offsetTop ?? 0;
      setViewportBox({
        top,
        height,
        keyboardOpen: window.innerHeight - height > 80,
      });
    };

    apply();
    const vv = window.visualViewport;
    vv?.addEventListener("resize", apply);
    vv?.addEventListener("scroll", apply);
    window.addEventListener("resize", apply);
    return () => {
      vv?.removeEventListener("resize", apply);
      vv?.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !isMobileViewport()) return;

    const { body } = document;
    const scrollY = window.scrollY;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      overflow: body.style.overflow,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.overflow = "hidden";

    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.left = prev.left;
      body.style.right = prev.right;
      body.style.overflow = prev.overflow;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || loading) return;

    if (question.length > MAX_QUESTION_LENGTH) {
      setError(`Please keep your question under ${MAX_QUESTION_LENGTH} characters.`);
      return;
    }

    setError(null);

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: question };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const answer = await askFareedAi(question);
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: answer },
      ]);
    } catch (err) {
      if (err instanceof FareedAiError && err.status === 429) {
        setError("Too many requests. Please try again in a few minutes.");
      } else {
        setError("Sorry, I couldn't reach the server. Try again in a moment.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputTooLong = input.trim().length > MAX_QUESTION_LENGTH;

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fareed AI"
          className={cn(
            "z-50 flex flex-col overflow-hidden animate-in fade-in duration-200",
            "fixed inset-0 h-dvh bg-white",
            "sm:inset-auto sm:bottom-20 sm:right-5 sm:h-[min(70vh,28rem)] sm:w-96",
            "sm:rounded-3xl sm:border sm:border-black/10 sm:shadow-2xl sm:bg-white",
            "sm:slide-in-from-bottom-4",
          )}
          style={
            viewportBox
              ? {
                  top: viewportBox.top,
                  height: viewportBox.height,
                  left: 0,
                  right: 0,
                  bottom: "auto",
                }
              : undefined
          }
        >
          <div
            className={cn(
              "flex items-center gap-2 border-b border-[color:var(--color-border)] px-3 bg-muted shrink-0",
              "py-3 sm:py-2.5",
              "pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-2.5",
            )}
          >
            <img
              src="/fareed.jpg"
              alt=""
              className="size-8 rounded-full object-cover object-center bg-white"
            />
            <div className="flex-1 text-left text-sm font-medium text-foreground">
              Fareed AI
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2.5 -mr-1.5 rounded-md hover:bg-black/[0.04] text-muted-foreground sm:p-1 sm:mr-0"
              aria-label="Close Fareed AI"
            >
              <X className="size-5 sm:hidden" />
              <Minus className="size-3.5 hidden sm:block" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-3 space-y-3"
          >
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground px-1">
                <Loader2 className="size-3.5 animate-spin text-[color:var(--color-neon-green)]" />
                thinking…
              </div>
            )}
            {messages.length === 1 && !loading && (
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-1.5 pt-1">
                {STARTERS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="text-left text-sm px-3 py-2.5 rounded-full bg-muted text-foreground hover:bg-black/[0.06] transition-colors min-h-11 sm:min-h-0"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className={cn(
              "border-t border-[color:var(--color-border)] shrink-0 space-y-2 px-3 pt-3 sm:p-2.5",
              viewportBox?.keyboardOpen
                ? "pb-3"
                : "pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-2.5",
            )}
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Ask about Fareed…"
                disabled={loading}
                maxLength={MAX_QUESTION_LENGTH + 50}
                enterKeyHint="send"
                autoComplete="off"
                autoCorrect="on"
                className="flex-1 min-w-0 rounded-full border-0 bg-muted px-4 py-3 sm:py-2 text-base sm:text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/15 disabled:opacity-50"
              />
              <Button
                type="submit"
                size="icon"
                disabled={loading || !input.trim() || inputTooLong}
                aria-label="Send message"
                className="shrink-0 size-12 sm:size-9 rounded-full bg-foreground text-background hover:bg-foreground/85"
              >
                <Send className="size-4" />
              </Button>
            </div>
            {error && (
              <p className="text-[11px] text-[color:var(--color-destructive)] leading-snug">
                {error}
              </p>
            )}
            <p
              className={cn(
                "text-[10px] px-1",
                inputTooLong ? "text-[color:var(--color-destructive)]" : "text-muted-foreground",
              )}
            >
              {input.trim().length}/{MAX_QUESTION_LENGTH}
            </p>
          </form>
        </div>
      )}

      <div
        className={cn(
          "fixed z-50 flex items-end gap-2.5",
          "right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))]",
        )}
      >
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative mb-1 max-w-44 rounded-2xl border border-black/10 bg-white px-3.5 py-2.5 text-left text-sm leading-snug text-foreground shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-300 sm:hidden"
          >
            Ask me a question
            <span
              aria-hidden
              className="absolute -right-1.5 bottom-3 size-3 rotate-45 border-r border-t border-black/10 bg-white"
            />
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-full text-sm border",
            "size-14 sm:size-auto sm:px-4 sm:py-2.5",
            open && "hidden sm:inline-flex",
            open
              ? "bg-white border-black/10 text-muted-foreground hover:text-foreground shadow-lg"
              : "animate-fareed-bounce motion-reduce:animate-none bg-foreground text-background border-foreground hover:bg-foreground/85",
          )}
          aria-expanded={open}
          aria-label={open ? "Close Fareed AI" : "Open Fareed AI"}
        >
          {open ? (
            <X className="size-4" />
          ) : (
            <img
              src="/fareed.jpg"
              alt=""
              className="size-9 sm:size-7 rounded-full object-cover object-center bg-white"
            />
          )}
          <span className="hidden sm:inline">Fareed AI</span>
        </button>
      </div>
    </>
  );
}
