import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2024-04-10" });

// POST /api/webhooks/stripe
export async function POST(req: NextRequest) {
  const payload   = await req.text();
  const signature = req.headers.get("stripe-signature") ?? "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("[Stripe] Invalid signature:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "customer.subscription.created":
      console.log("[Stripe] Subscription created:", event.data.object);
      // TODO: update user plan in DB
      break;
    case "customer.subscription.deleted":
      console.log("[Stripe] Subscription cancelled:", event.data.object);
      // TODO: downgrade user
      break;
    case "invoice.payment_failed":
      console.log("[Stripe] Payment failed:", event.data.object);
      // TODO: notify user, pause AI
      break;
    case "invoice.payment_succeeded":
      console.log("[Stripe] Payment succeeded:", event.data.object);
      break;
    default:
      console.log("[Stripe] Unhandled event:", event.type);
  }

  return NextResponse.json({ received: true });
}
