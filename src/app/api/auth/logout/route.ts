import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  (await cookies()).set("access_token", "", { path: "/", maxAge: 0 });
  (await cookies()).set("refresh_token", "", { path: "/", maxAge: 0 });
  return NextResponse.json({ ok: true });
}
