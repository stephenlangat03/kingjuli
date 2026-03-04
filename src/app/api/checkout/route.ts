import { NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe - return error if no secret key is configured
const getStripe = () => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return new Stripe(secretKey, {
    apiVersion: "2026-02-25.clover" as const,
  });
};

export async function POST(request: Request) {
  try {
    // Check if Stripe is configured first
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: "Payment processing is not configured. Please set STRIPE_SECRET_KEY environment variable." },
        { status: 503 }
      );
    }

    const stripe = getStripe();
    const body = await request.json();
    const { items, customerEmail, shippingAddress } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "No items in cart" },
        { status: 400 }
      );
    }

    // Calculate order total
    const subtotal = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity,
      0
    );
    const shippingCost = subtotal >= 50 ? 0 : 9.99;
    const total = subtotal + shippingCost;

    // Create line items for Stripe
    const lineItems = items.map((item: { id: number; name: string; price: number; quantity: number; image: string }) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          images: [item.image.startsWith("http") ? item.image : `https:${item.image}`],
        },
        unit_amount: Math.round(item.price * 100), // Stripe uses cents
      },
      quantity: item.quantity,
    }));

    // Add shipping as a line item if not free
    if (shippingCost > 0) {
      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: "Shipping",
          },
          unit_amount: Math.round(shippingCost * 100),
        },
        quantity: 1,
      });
    }

    // Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${request.headers.get("origin")}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get("origin")}/checkout`,
      customer_email: customerEmail,
      shipping_address_collection: {
        allowed_countries: ["US", "GB", "CA", "AU", "DE", "FR", "KE", "NG", "ZA"],
      },
      metadata: {
        customerName: `${shippingAddress?.firstName || ""} ${shippingAddress?.lastName || ""}`,
        shippingAddress: JSON.stringify(shippingAddress),
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    
    // Provide more informative error messages
    if (error instanceof Error) {
      if (error.message.includes("STRIPE_SECRET_KEY")) {
        return NextResponse.json(
          { error: "Payment processing is not configured. Please contact the store administrator." },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: error.message || "Failed to create checkout session" },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
