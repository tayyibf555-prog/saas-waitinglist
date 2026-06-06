import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase/server";
import { WAITLIST_SEED, isSupabaseConfigured } from "@/lib/config";

export const dynamic = "force-dynamic";

const TABLE = "waitlist";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// In-memory fallback so the page is fully interactive before Supabase is wired
// up. Resets when the server restarts — purely for local preview.
let demoExtra = 0;
const demoEmails = new Set<string>();

async function realCount(): Promise<number> {
  const supabase = getServerSupabase();
  if (!supabase) return WAITLIST_SEED;
  const { count, error } = await supabase
    .from(TABLE)
    .select("*", { count: "exact", head: true });
  if (error) throw error;
  return WAITLIST_SEED + (count ?? 0);
}

export async function GET() {
  if (!isSupabaseConfigured) {
    return NextResponse.json({ count: WAITLIST_SEED + demoExtra, mode: "preview" });
  }
  try {
    return NextResponse.json({ count: await realCount(), mode: "live" });
  } catch {
    return NextResponse.json({ count: WAITLIST_SEED + demoExtra, mode: "preview" });
  }
}

export async function POST(request: Request) {
  let email = "";
  try {
    const body = await request.json();
    email = String(body?.email ?? "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  // Preview mode — no database connected yet.
  if (!isSupabaseConfigured) {
    if (!demoEmails.has(email)) {
      demoEmails.add(email);
      demoExtra += 1;
    }
    return NextResponse.json({
      count: WAITLIST_SEED + demoExtra,
      mode: "preview",
      alreadyJoined: false,
    });
  }

  const supabase = getServerSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  }

  const { error } = await supabase.from(TABLE).insert({ email });

  // Unique-violation => they already signed up. Treat as success.
  let alreadyJoined = false;
  if (error) {
    if (error.code === "23505") {
      alreadyJoined = true;
    } else {
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }
  }

  try {
    return NextResponse.json({ count: await realCount(), mode: "live", alreadyJoined });
  } catch {
    return NextResponse.json({ count: WAITLIST_SEED, mode: "live", alreadyJoined });
  }
}
