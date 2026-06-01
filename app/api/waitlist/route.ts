import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

import { createClient, SupabaseClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const STORAGE_FILE = path.join(process.cwd(), "data", "local-waitlist.json");
const STORAGE_DIR = path.join(process.cwd(), "data");

const SEED_COUNT = 487; // the number we display on the landing page
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

async function readLocal(): Promise<{ count: number; emails: string[] }> {
  try {
    const raw = await fs.readFile(STORAGE_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      count: SEED_COUNT + (parsed.emails?.length ?? 0),
      emails: parsed.emails ?? [],
    };
  } catch {
    return { count: SEED_COUNT, emails: [] };
  }
}

async function writeLocal(emails: string[]): Promise<number> {
  await fs.mkdir(STORAGE_DIR, { recursive: true });
  await fs.writeFile(
    STORAGE_FILE,
    JSON.stringify({ emails, updatedAt: new Date().toISOString() }, null, 2),
    "utf-8"
  );
  return SEED_COUNT + emails.length;
}

export async function GET() {
  const sb = getSupabase();
  if (sb) {
    const { count, error } = await sb
      .from("waitlist")
      .select("*", { count: "exact", head: true });
    if (!error) {
      return NextResponse.json({ count: (count ?? 0) + SEED_COUNT });
    }
  }
  const { count } = await readLocal();
  return NextResponse.json({ count });
}

export async function POST(req: Request) {
  let body: { email?: string; referrer?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email." },
      { status: 400 }
    );
  }

  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("waitlist").insert({
      email,
      referrer: body.referrer ?? null,
      created_at: new Date().toISOString(),
    });
    if (error && !error.message.toLowerCase().includes("duplicate")) {
      return NextResponse.json(
        { error: "Could not save. Try again." },
        { status: 500 }
      );
    }
    const { count } = await sb
      .from("waitlist")
      .select("*", { count: "exact", head: true });
    return NextResponse.json({
      count: (count ?? 0) + SEED_COUNT,
      message: "You're in.",
    });
  }

  // local fallback
  const { emails } = await readLocal();
  if (!emails.includes(email)) {
    emails.push(email);
  }
  const count = await writeLocal(emails);
  return NextResponse.json({ count, message: "You're in." });
}
