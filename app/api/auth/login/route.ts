import { NextRequest, NextResponse } from "next/server";
import { ensureGuestProfile } from "@/lib/state/mockDb";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { email?: string; password?: string };
  if (!body.email || !body.password) return NextResponse.json({ error: "Email and password required." }, { status: 400 });

  const profile = ensureGuestProfile("guest-user");
  const response = NextResponse.json({ profile });
  response.cookies.set("bookforge_user", profile.id, { httpOnly: false, sameSite: "lax", path: "/" });
  return response;
}
