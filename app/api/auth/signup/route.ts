import { NextRequest, NextResponse } from "next/server";
import { ensureGuestProfile } from "@/lib/state/mockDb";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { name?: string; email?: string; password?: string };
  if (!body.name || !body.email || !body.password) {
    return NextResponse.json({ error: "Name, email and password required." }, { status: 400 });
  }
  const profile = ensureGuestProfile("guest-user");
  profile.name = body.name;
  const response = NextResponse.json({ profile });
  response.cookies.set("bookforge_user", profile.id, { httpOnly: false, sameSite: "lax", path: "/" });
  return response;
}
