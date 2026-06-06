"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { Component as ShatterButton } from "@/components/ui/shatter-button";
import { getBrowserSupabase } from "@/lib/supabase/client";

type Status = "idle" | "loading" | "success" | "error";

const AVATARS = [
  { initials: "DA", tone: "#5750e3" },
  { initials: "RK", tone: "#16151a" },
  { initials: "MS", tone: "#7c73ff" },
  { initials: "JT", tone: "#9b93ff" },
  { initials: "E0", tone: "#4b44c9" },
];

export function WaitlistPanelV10({
  initialCount,
  mode,
}: {
  initialCount: number;
  mode: "live" | "preview";
}) {
  const [count, setCount] = useState(initialCount);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const countRef = useRef(initialCount);
  countRef.current = count;

  const bump = (next: number) =>
    setCount((c) => {
      const v = Math.max(c, next);
      countRef.current = v;
      return v;
    });

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (supabase) {
      const channel = supabase
        .channel("waitlist-live-v10")
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "waitlist" }, () =>
          bump(countRef.current + 1),
        )
        .subscribe();
      const poll = setInterval(reconcile, 15000);
      return () => {
        supabase.removeChannel(channel);
        clearInterval(poll);
      };
    }
    const poll = setInterval(reconcile, 12000);
    return () => clearInterval(poll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function reconcile() {
    try {
      const res = await fetch("/api/waitlist", { cache: "no-store" });
      const data = await res.json();
      if (typeof data.count === "number") bump(data.count);
    } catch {
      /* ignore */
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }
      if (typeof data.count === "number") bump(data.count);
      setStatus("success");
      setMessage(
        data.alreadyJoined
          ? "You're already on the list — good things ahead."
          : "You're in. Your early-access invite is on the way.",
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <form onSubmit={onSubmit}>
        <div className="rainbow-pill rounded-full">
          <div
            className={`flex items-center gap-2 rounded-full border bg-white p-1.5 pl-5 shadow-[0_10px_30px_-12px_rgba(22,21,26,0.2)] transition-colors ${
              status === "error" ? "border-[#e5484d]" : "border-[#e7e5e0] focus-within:border-[#16151a]"
            }`}
          >
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="you@youragency.com"
              aria-label="Email address"
              disabled={status === "success"}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-[#16151a] placeholder:text-[#a8a49c] focus:outline-none disabled:opacity-60"
            />
            <ShatterButton
              className="!rounded-full !px-6 !py-2.5 !text-sm shrink-0"
              shatterColor="#5750e3"
            >
              {status === "loading" ? "Joining…" : status === "success" ? "Joined ✓" : "Get early access"}
            </ShatterButton>
          </div>
        </div>
        <div className="mt-3 min-h-5 text-center text-sm">
          {message ? (
            <span className={status === "error" ? "text-[#cc3b40]" : "text-[#6b6760]"}>{message}</span>
          ) : (
            <span className="text-[#a8a49c]">Free white-label setup for early-access agencies. No card required.</span>
          )}
        </div>
      </form>

      {/* Social proof + live counter */}
      <div className="mt-7 flex flex-col items-center gap-3">
        <div className="flex -space-x-2.5">
          {AVATARS.map((a) => (
            <span
              key={a.initials}
              className="grid h-8 w-8 place-items-center rounded-full text-[11px] font-semibold text-white ring-2 ring-[#faf9f7]"
              style={{ backgroundColor: a.tone }}
            >
              {a.initials}
            </span>
          ))}
        </div>
        <p className="flex items-center gap-2 text-[15px] text-[#6b6760]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5750e3] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5750e3]" />
          </span>
          <span className="font-semibold tnum text-[#16151a]">
            <AnimatedNumber value={count} />
          </span>
          agencies on the {mode === "live" ? "early-access" : "preview"} list
        </p>
      </div>
    </div>
  );
}
