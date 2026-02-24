import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_BASE = process.env.BACKEND_BASE_URL || "http://localhost:7070";

// GET: studentlar ro'yxati
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    const backendUrl = new URL(`${BACKEND_BASE}/api/auth/students`);
    url.searchParams.forEach((v, k) => backendUrl.searchParams.set(k, v));

    const r = await fetch(backendUrl.toString(), {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    const data = await r.json().catch(() => null);

    if (!r.ok) {
      return NextResponse.json(
        { message: "Backend error", status: r.status, data },
        { status: r.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json(
      { message: e?.message || "Server error" },
      { status: 500 }
    );
  }
}

// POST: student yaratish
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));

    const r = await fetch(`${BACKEND_BASE}/api/auth/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await r.json().catch(() => null);

    if (!r.ok) {
      return NextResponse.json(
        { message: "Backend error", status: r.status, data },
        { status: r.status }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json(
      { message: e?.message || "Server error" },
      { status: 500 }
    );
  }
}