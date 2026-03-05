import Stripe from "stripe";
import type { SubscriptionTier } from "@/lib/types";

export const SUBSCRIPTION_PRICING: Record<
  SubscriptionTier,
  { name: string; price: number; projects: string; credits: string }
> = {
  free: { name: "Free", price: 0, projects: "1", credits: "10" },
  pro_monthly: { name: "Pro Monthly", price: 9.99, projects: "Unlimited", credits: "100/month" },
  pro_annual: { name: "Pro Annual", price: 79.99, projects: "Unlimited", credits: "1200/year" },
  book_pack: { name: "Book Pack", price: 29, projects: "1", credits: "50" },
  lifetime: { name: "Lifetime", price: 199, projects: "Unlimited", credits: "1000/year" },
};

export function getStripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}
