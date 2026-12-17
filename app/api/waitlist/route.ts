import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const directory = path.join(process.cwd(), "data");
const file = path.join(directory, "local-waitlist.json");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getStore() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) return createClient(url, key, { auth: { persistSession: false } });
  // Do not silently divert signups into an ephemeral deployment filesystem.
  if (url || key || process.env.NODE_ENV === "production") throw new Error("Missing durable storage");
  return null;
}

async function localEmails(): Promise<string[]> {
  let data: string;
  try {
    data = await fs.readFile(file, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  const { emails } = JSON.parse(data);
  if (!Array.isArray(emails) || emails.some(value => typeof value !== "string")) {
    throw new Error("Invalid local waitlist");
  }
  return emails;
}

// For the single-process local dev server only. The production store uses a
// unique email index; retries are idempotent in both modes.
let writeQueue: Promise<void> = Promise.resolve();
function joinLocal(email: string) {
  const job = writeQueue.then(async () => {
    const emails = await localEmails();
    if (emails.includes(email)) return;
    emails.push(email);
    await fs.mkdir(directory, { recursive: true });
    const temp = file + "." + randomUUID() + ".tmp";
    try {
      await fs.writeFile(temp, JSON.stringify({ emails, updatedAt: new Date().toISOString() }), {
        flag: "wx", mode: 0o600,
      });
      await fs.rename(temp, file);
    } finally {
      await fs.unlink(temp).catch(() => undefined);
    }
  });
  writeQueue = job.catch(() => undefined);
  return job;
}

function unavailable() {
  return NextResponse.json({ error: "The waitlist is temporarily unavailable. Please try again later." }, { status: 503 });
}

export async function GET() {
  try {
    const db = getStore();
    if (!db) return NextResponse.json({ count: (await localEmails()).length });
    const { count, error } = await db.from("waitlist").select("id", { count: "exact", head: true });
    if (error || count === null) return unavailable();
    return NextResponse.json({ count });
  } catch {
    return unavailable();
  }
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  const referrer = typeof body.referrer === "string" ? body.referrer.slice(0, 240) : null;
  try {
    const db = getStore();
    if (db) {
      const { error } = await db.from("waitlist").insert({ email, referrer });
      if (error && error.code !== "23505") return unavailable();
    } else {
      await joinLocal(email);
    }
    return NextResponse.json({ message: "You’re on the list." });
  } catch {
    return unavailable();
  }
}
