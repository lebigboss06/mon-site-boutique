import Stripe from "stripe";

type CheckoutItem = {
  title: string;
  planLabel: string;
  unitPrice: number;
  quantity: number;
};

type CheckoutBody = {
  items?: CheckoutItem[];
};

export async function POST(request: Request) {
  try {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!stripeKey) {
      console.error("Stripe API error: STRIPE_SECRET_KEY is missing");
      return Response.json(
        { error: "Variable STRIPE_SECRET_KEY manquante." },
        { status: 500 },
      );
    }

    if (!siteUrl) {
      console.error("Stripe API error: NEXT_PUBLIC_SITE_URL is missing");
      return Response.json(
        { error: "Variable NEXT_PUBLIC_SITE_URL manquante." },
        { status: 500 },
      );
    }

    const { items = [] } = (await request.json()) as CheckoutBody;

    if (!items.length) {
      return Response.json({ error: "Panier vide." }, { status: 400 });
    }

    const sanitizedItems = items.filter(
      (item) => item.quantity > 0 && item.unitPrice > 0,
    );

    if (!sanitizedItems.length) {
      return Response.json({ error: "Articles invalides." }, { status: 400 });
    }

    const stripe = new Stripe(stripeKey);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      line_items: sanitizedItems.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: "eur",
          unit_amount: Math.round(item.unitPrice * 100),
          product_data: {
            name: `${item.title} (${item.planLabel})`,
          },
        },
      })),
    });

    if (!session.url) {
      console.error("Stripe API error: session.url is missing");
      return Response.json(
        { error: "Impossible de recuperer l'URL Stripe." },
        { status: 500 },
      );
    }

    return Response.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue Stripe.";
    console.error(error);
    console.error("Stripe session creation error:", error);
    return Response.json({ error: message }, { status: 500 });
  }
}
