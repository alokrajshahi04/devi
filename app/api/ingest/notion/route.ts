import { NextResponse } from "next/server";

import { fetchNotion, formatNotionContext } from "@/lib/connectors/notion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function POST(req: Request) {
  let body: { token?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { token } = body;
  if (!token) {
    return NextResponse.json({ error: "Missing Notion token" }, { status: 400 });
  }

  try {
    const data = await fetchNotion(token);
    const contextText = formatNotionContext(data);
    return NextResponse.json({ ...data, contextText });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
