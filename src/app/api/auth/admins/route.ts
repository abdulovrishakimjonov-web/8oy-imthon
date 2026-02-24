import { NextResponse } from "next/server";

export const dynamic = "force-dynamic"; // cache muammolarini oldini oladi (ixtiyoriy)

const BACKEND_BASE = process.env.BACKEND_BASE_URL || "http://localhost:7070";

// GET: adminlar ro‘yxati (backend endpointni o'zingnikiga mosla)
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    // query paramsni backendga uzatish (page, limit, search, ...)
    const backendUrl = new URL(`${BACKEND_BASE}/api/auth/admins`);
    url.searchParams.forEach((v, k) => backendUrl.searchParams.set(k, v));

    const r = await fetch(backendUrl.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // agar backend token talab qilsa, shu yerga qo'shasan (cookies’dan olib)
        // Authorization: `Bearer ${token}`,
      },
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

// POST: admin yaratish (backend endpointni o'zingnikiga mosla)
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));

    const r = await fetch(`${BACKEND_BASE}/api/auth/admins`, {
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