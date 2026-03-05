import { NextResponse } from "next/server";
import { ensureGuestProfile } from "@/lib/state/mockDb";

export async function GET() {
  const profile = ensureGuestProfile();
  return NextResponse.json({ profile });
}
