import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-16 sm:px-6">
      <section className="w-full rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-[#0b1a16] to-[#0f0f1e] p-8 text-center shadow-[0_0_60px_-20px_rgba(16,185,129,0.8)]">
        <p className="text-sm tracking-wider text-emerald-300 uppercase">Paiement confirme</p>
        <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">
          Merci pour votre commande.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-300 sm:text-base">
          Votre paiement Stripe Checkout a ete valide avec succes. Vous pouvez retourner
          a la boutique.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl border border-emerald-300/40 bg-emerald-500/20 px-5 py-3 font-semibold text-emerald-100 transition hover:bg-emerald-500/30"
        >
          Retour a la boutique
        </Link>
      </section>
    </main>
  );
}
