import { WaitlistPanelV10 } from "@/components/WaitlistPanelV10";
import CardFlip from "@/components/ui/card-flip";
import { getServerSupabase } from "@/lib/supabase/server";
import { BRAND, WAITLIST_SEED, isSupabaseConfigured } from "@/lib/config";

export const dynamic = "force-dynamic";

async function getInitial(): Promise<{ count: number; mode: "live" | "preview" }> {
  if (!isSupabaseConfigured) return { count: WAITLIST_SEED, mode: "preview" };
  try {
    const supabase = getServerSupabase();
    if (!supabase) return { count: WAITLIST_SEED, mode: "preview" };
    const { count } = await supabase.from("waitlist").select("*", { count: "exact", head: true });
    return { count: WAITLIST_SEED + (count ?? 0), mode: "live" };
  } catch {
    return { count: WAITLIST_SEED, mode: "preview" };
  }
}

export default async function Home() {
  const { count, mode } = await getInitial();

  return (
    <div className="v10 relative min-h-dvh overflow-hidden" style={{ backgroundColor: "#faf9f7" }}>
      {/* v1's gradient mesh, mixed in — then faded into the canvas */}
      <div aria-hidden className="mesh pointer-events-none absolute inset-x-0 -top-24 h-[62vh] opacity-90" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[62vh]"
        style={{ background: "linear-gradient(180deg, transparent 42%, #faf9f7 95%)" }}
      />

      <div className="relative mx-auto flex min-h-dvh max-w-5xl flex-col px-6">
        {/* Nav */}
        <header className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#16151a] text-sm text-white" aria-hidden>
              {BRAND.mark}
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-[#16151a]">{BRAND.name}</span>
          </div>
          <span className="rounded-full border border-[#e7e5e0] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#6b6760] backdrop-blur">
            Early access · Q3 2026
          </span>
        </header>

        {/* Hero */}
        <main className="flex flex-1 flex-col items-center pt-14 text-center sm:pt-20">
          <p className="rise font-mono-v text-[11px] uppercase tracking-[0.2em] text-[#5750e3]" style={{ animationDelay: "60ms" }}>
            White-label platform · for agencies
          </p>

          <h1
            className="rise mt-5 max-w-3xl font-semibold tracking-tight text-[#16151a]"
            style={{
              animationDelay: "140ms",
              fontSize: "clamp(2.6rem, 6.4vw, 4.6rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
            }}
          >
            <span className="gradient-text">Your brand</span> on every tool
            your clients need.
          </h1>

          <p
            className="rise mt-6 max-w-xl text-[18px] leading-relaxed text-[#6b6760]"
            style={{ animationDelay: "220ms" }}
          >
            White-label SMS, email, CRM, automations and booking — under your
            brand, your domain, your prices. Launch in days, not quarters.
          </p>

          <div className="rise mt-9 w-full" style={{ animationDelay: "300ms" }}>
            <WaitlistPanelV10 initialCount={count} mode={mode} />
          </div>

          {/* Product shot — soft shadow + aurora */}
          <div className="rise relative mt-16 w-full" style={{ animationDelay: "440ms" }}>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -top-8 bottom-4 mx-auto max-w-3xl rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgba(87,80,227,0.20), transparent)" }}
            />
            <ProductShot />
          </div>

          {/* Toolkit — pastel module grid (from v11, recolored to v10) */}
          <Toolkit />

          {/* The math — margin-proof band (from v11, recolored to v10) */}
          <div className="mb-20 flex w-full justify-center">
            <MathBand />
          </div>
        </main>

        {/* Footer */}
        <footer className="flex flex-col gap-2 border-t border-[#e7e5e0] py-6 text-[13px] text-[#8a857d] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-[#16151a]">Privacy</a>
            <a href="#" className="transition-colors hover:text-[#16151a]">Contact</a>
            <a href="#" className="transition-colors hover:text-[#16151a]">@{BRAND.name.toLowerCase()}</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

function Toolkit() {
  const modules = [
    {
      title: "SMS",
      subtitle: "Two-way texting, your number",
      description: "Send campaigns, automate replies, and run every conversation under your own number.",
      features: ["Your number", "2-way inbox", "Bulk campaigns", "Auto-replies"],
      color: "#5750e3",
    },
    {
      title: "Email",
      subtitle: "Branded email marketing",
      description: "Design, send and track email campaigns from your own domain and brand.",
      features: ["Your domain", "Drag-drop builder", "Open & click tracking", "Sequences"],
      color: "#6a5cf0",
    },
    {
      title: "CRM",
      subtitle: "Pipelines & contacts",
      description: "Track every lead and deal in pipelines your clients experience as yours.",
      features: ["Custom pipelines", "Contact timeline", "Tags & segments", "Deal stages"],
      color: "#8b5cf6",
    },
    {
      title: "Automations",
      subtitle: "Workflows on autopilot",
      description: "Build triggers and actions that run your clients' busywork for them.",
      features: ["Visual builder", "Triggers & actions", "Scheduling", "Webhooks"],
      color: "#5b8def",
    },
    {
      title: "Booking",
      subtitle: "Calendars & scheduling",
      description: "Let your clients' customers book time on branded scheduling pages.",
      features: ["Branded pages", "Calendar sync", "Reminders", "Round-robin"],
      color: "#e85aa8",
    },
    {
      title: "Payments",
      subtitle: "Invoices & subscriptions",
      description: "Bill clients and collect payments — at the prices you set.",
      features: ["Your prices", "Invoices", "Subscriptions", "Auto-collect"],
      color: "#ff7a5c",
    },
  ];
  return (
    <section className="relative mt-24 w-full">
      <p className="font-mono-v text-[11px] uppercase tracking-[0.18em] text-[#a8a49c]">The toolkit</p>
      <h2
        className="mx-auto mt-3 max-w-2xl font-semibold tracking-tight text-[#16151a]"
        style={{ fontSize: "clamp(1.8rem, 4.2vw, 2.6rem)", letterSpacing: "-0.03em" }}
      >
        Everything they need, <span className="gradient-text">under your name.</span>
      </h2>
      <div className="mt-12 grid place-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <CardFlip
            key={m.title}
            title={m.title}
            subtitle={m.subtitle}
            description={m.description}
            features={m.features}
            color={m.color}
          />
        ))}
      </div>
    </section>
  );
}

function MathBand() {
  const stats = [
    { v: "$79", l: "your cost / client" },
    { v: "$299", l: "you charge" },
    { v: "$6,600", l: "kept at 30 clients" },
  ];
  return (
    <section className="mt-20 w-full max-w-3xl rounded-[32px] bg-[#16151a] px-8 py-16 text-center text-white">
      <p className="font-mono-v text-[11px] uppercase tracking-[0.2em] text-white/45">The math</p>
      <p
        className="mx-auto mt-4 max-w-2xl font-semibold leading-tight tracking-tight"
        style={{ fontSize: "clamp(1.7rem, 3.8vw, 2.4rem)", letterSpacing: "-0.02em" }}
      >
        Agencies keep an average of <span className="tnum" style={{ color: "#9b93ff" }}>$220</span> per client, every month.
      </p>
      <p className="mx-auto mt-4 max-w-md text-[16px] text-white/55">
        You set the price. We bill at cost. You keep the difference — at scale.
      </p>
      <div className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/12 pt-8">
        {stats.map((s) => (
          <div key={s.l}>
            <div className="text-2xl font-bold tnum tracking-tight">{s.v}</div>
            <div className="mt-1 font-mono-v text-[11px] uppercase tracking-wide text-white/40">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductShot() {
  const stats = [
    { label: "Messages sent", value: "48,920" },
    { label: "Active clients", value: "248" },
    { label: "Delivery rate", value: "99.2%" },
  ];
  return (
    <div
      className="mx-auto w-full max-w-3xl overflow-hidden rounded-[20px] border border-[#ecebe6] bg-white"
      style={{ boxShadow: "rgba(22,21,26,0.08) 0 2px 6px, rgba(22,21,26,0.16) 4px 12px 40px -8px" }}
    >
      <div className="flex items-center gap-2 border-b border-[#f1f0ec] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e7e5e0]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e7e5e0]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e7e5e0]" />
        <div className="ml-3 flex items-center gap-1.5 rounded-md bg-[#f6f5f2] px-3 py-1 text-[12px] text-[#8a857d]">
          <span className="text-[#5750e3]">🔒</span> app.youragency.com
        </div>
      </div>
      <div className="flex">
        <div className="hidden w-44 shrink-0 border-r border-[#f1f0ec] p-5 text-left sm:block">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[#5750e3] text-xs font-bold text-white">A</span>
            <span className="text-sm font-semibold text-[#16151a]">Acme Agency</span>
          </div>
          <nav className="mt-6 space-y-1 text-[13px]">
            {["Dashboard", "Conversations", "Contacts", "Automations", "Calendar", "Billing"].map((n, i) => (
              <div key={n} className={`rounded-lg px-3 py-2 ${i === 0 ? "bg-[#f0effb] font-medium text-[#5750e3]" : "text-[#6b6760]"}`}>
                {n}
              </div>
            ))}
          </nav>
        </div>
        <div className="flex-1 p-7 text-left">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] text-[#8a857d]">Good morning</p>
              <p className="text-xl font-semibold text-[#16151a]">Acme Agency</p>
            </div>
            <span className="rounded-full bg-[#f0effb] px-2.5 py-1 text-[11px] font-medium text-[#5750e3]">All systems live</span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-[#f6f5f2] p-4">
                <div className="text-2xl font-semibold tnum tracking-tight text-[#16151a]">{s.value}</div>
                <div className="mt-1 text-[12px] text-[#8a857d]">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-[#f6f5f2] p-4">
            <div className="flex items-center justify-between text-[12px] text-[#8a857d]">
              <span>Activity · last 14 days</span>
              <span className="font-medium text-[#5750e3]">▲ 24%</span>
            </div>
            <div className="mt-4 flex h-14 items-end gap-1.5">
              {[40, 52, 46, 64, 58, 76, 62, 84, 72, 90, 80, 68, 86, 100].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 13 ? "#5750e3" : "#e4e2f5" }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
