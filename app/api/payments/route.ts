import { NextRequest, NextResponse } from "next/server";
import { SUBSCRIPTION_PRICING } from "@/lib/payments/stripe";

export async function GET() {
  return NextResponse.json({ tiers: SUBSCRIPTION_PRICING, extraCredits: { price: 5, amount: 20 } });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { tier: string };
  return NextResponse.json({
    message: `Checkout initialized for ${body.tier}. Configure Stripe keys for live processing.`,
  });
}
