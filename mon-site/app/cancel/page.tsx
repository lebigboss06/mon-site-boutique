import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-16 sm:px-6">
      <section className="w-full rounded-3xl border border-violet-400/30 bg-gradient-to-br from-[#1a1028] to-[#0d0a18] p-8 text-center shadow-[0_0_60px_-20px_rgba(168,85,247,0.8)]">
        <p className="text-sm tracking-wider text-violet-300 uppercase">Paiement annule</p>
        <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">
          La commande n&apos;a pas ete finalisee.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-300 sm:text-base">
          Aucun debit n&apos;a ete effectue. Vous pouvez revenir au panier et relancer le
          paiement via Stripe Checkout.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl border border-violet-300/40 bg-violet-500/20 px-5 py-3 font-semibold text-violet-100 transition hover:bg-violet-500/30"
        >
          Retour au panier
        </Link>
      </section>
    </main>
  );
}
