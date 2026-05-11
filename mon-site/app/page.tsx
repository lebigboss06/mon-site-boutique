"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

type Plan = {
  id: "1m" | "3m" | "6m" | "lifetime";
  label: string;
  price: number;
  badge: string;
};

type Product = {
  id: number;
  title: string;
  category: string;
  basePrice: number;
  description: string;
  imageSrc: "/images/hero.png" | "/images/banner.png" | "/images/logo.png";
};

type CartItem = {
  key: string;
  title: string;
  planLabel: string;
  unitPrice: number;
  quantity: number;
};

type ShowcaseImage = {
  id: number;
  title: string;
  subtitle: string;
  src: string;
};

const plans: Plan[] = [
  { id: "1m", label: "1 mois", price: 30, badge: "Start" },
  { id: "3m", label: "3 mois", price: 70, badge: "Pro" },
  { id: "6m", label: "6 mois", price: 80, badge: "Elite" },
  { id: "lifetime", label: "durée de vie", price: 100, badge: "Ultimate" },
];

const products: Product[] = [
  {
    id: 1,
    title: "Fortnite internal cher",
    category: "Training Pack",
    basePrice: 29.99,
    description: "Pack d entrainement legal pour viser plus proprement en ranked BO7.",
    imageSrc: "/images/hero.png",
  },
  {
    id: 2,
    title: "hwid bo7",
    category: "Overlay",
    basePrice: 19.99,
    description: "Overlay violet/noir moderne pour stream et branding competitif.",
    imageSrc: "/images/banner.png",
  },
  {
    id: 3,
    title: "bo7 kern",
    category: "Optimisation",
    basePrice: 29.99,
    description: "Configuration complete pour fluidite FPS, stabilite et confort de jeu.",
    imageSrc: "/images/logo.png",
  },
];

const showcaseImages: ShowcaseImage[] = [
  {
    id: 1,
    title: "Call of Duty Combat Artwork",
    subtitle: "hero principal BO7",
    src: "/images/hero.png",
  },
  {
    id: 2,
    title: "Violet Tactical Interface",
    subtitle: "banniere premium",
    src: "/images/banner.png",
  },
  {
    id: 3,
    title: "Signature Kendira & MiniHack",
    subtitle: "logo navbar",
    src: "/images/logo.png",
  },
  {
    id: 4,
    title: "Banniere secondaire",
    subtitle: "section premium",
    src: "/images/banner.png",
  },
];

const reviews = [
  {
    id: 1,
    name: "RavenGhost",
    role: "Ranked Player",
    text: "UI premium, ultra fluide et le checkout est super propre sur mobile.",
  },
  {
    id: 2,
    name: "VioletOps",
    role: "Streamer",
    text: "Les effets glow et les cartes donnent un rendu boutique AAA.",
  },
  {
    id: 3,
    name: "NoxLeague",
    role: "Coach BO7",
    text: "Panier et plans tres clairs, conversion client plus facile.",
  },
];

const faqs = [
  {
    id: 1,
    q: "Comment choisir mon plan ?",
    a: "Clique sur 7 jours, 31 jours, 90 jours ou lifetime: le prix se met a jour instantanement.",
  },
  {
    id: 2,
    q: "Le panier calcule-t-il le total automatiquement ?",
    a: "Oui. Quantites, suppression et vidage du panier recalculent le total en direct.",
  },
  {
    id: 3,
    q: "Le checkout est-il realiste ?",
    a: "Oui, il inclut formulaire, mode de paiement, recapitulatif et validation simulee.",
  },
];

const particles = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  left: `${(index * 11) % 100}%`,
  top: `${(index * 17) % 100}%`,
  delay: `${(index % 8) * 0.6}s`,
  duration: `${5 + (index % 6)}s`,
}));

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPlans, setSelectedPlans] = useState<Record<number, Plan["id"]>>(() =>
    Object.fromEntries(products.map((product) => [product.id, "1m"])) as Record<
      number,
      Plan["id"]
    >,
  );
  const [selectedProductId, setSelectedProductId] = useState<number>(1);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [animatedCartCount, setAnimatedCartCount] = useState(0);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastText, setToastText] = useState("");
  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    country: "",
    city: "",
    zip: "",
    paymentMethod: "card",
  });
  const [activeImageId, setActiveImageId] = useState<number>(1);
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const [openDurationProductId, setOpenDurationProductId] = useState<number | null>(null);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? products[0],
    [selectedProductId],
  );

  const selectedProductPlan = useMemo(() => {
    const planId = selectedPlans[selectedProductId] ?? "1m";
    return plans.find((plan) => plan.id === planId) ?? plans[0];
  }, [selectedPlans, selectedProductId]);

  const getPlanForProduct = (productId: number) => {
    const planId = selectedPlans[productId] ?? "1m";
    return plans.find((plan) => plan.id === planId) ?? plans[0];
  };

  const getPriceForProduct = (productId: number) => getPlanForProduct(productId).price;

  const activeImage = useMemo(
    () => showcaseImages.find((image) => image.id === activeImageId) ?? showcaseImages[0],
    [activeImageId],
  );

  const selectedUnitPrice = useMemo(
    () => getPriceForProduct(selectedProductId),
    [selectedPlans, selectedProductId],
  );

  const selectedLinePrice = selectedUnitPrice * selectedQuantity;

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setToastVisible(false);
    }, 1800);
    if (!toastVisible) {
      clearTimeout(timer);
    }
    return () => clearTimeout(timer);
  }, [toastVisible]);

  useEffect(() => {
    if (animatedCartCount === cartCount) {
      return;
    }
    const interval = setInterval(() => {
      setAnimatedCartCount((prev) => {
        if (prev < cartCount) {
          return prev + 1;
        }
        if (prev > cartCount) {
          return prev - 1;
        }
        return prev;
      });
    }, 35);
    return () => clearInterval(interval);
  }, [animatedCartCount, cartCount]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
    [cart],
  );
  const vat = useMemo(() => Number((subtotal * 0.2).toFixed(2)), [subtotal]);
  const total = subtotal + vat;

  const showToast = (text: string) => {
    setToastText(text);
    setToastVisible(true);
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  const increaseSelectionQty = () => setSelectedQuantity((prev) => prev + 1);
  const decreaseSelectionQty = () =>
    setSelectedQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const addCartItem = (product: Product, quantity: number) => {
    const plan = getPlanForProduct(product.id);
    const key = `${product.id}-${plan.id}`;
    const unitPrice = plan.price;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          title: product.title,
          planLabel: plan.label,
          unitPrice,
          quantity,
        },
      ];
    });
    showToast("Produit ajoute au panier");
    setCheckoutMessage("Produit ajoute au panier.");
  };

  const addToCart = () => addCartItem(selectedProduct, selectedQuantity);

  const addSpecificProductToCart = (productId: number) => {
    const product = products.find((item) => item.id === productId);
    if (!product) {
      return;
    }
    addCartItem(product, 1);
  };

  const increaseCartQty = (key: string) =>
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );

  const decreaseCartQty = (key: string) =>
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item,
        )
        .filter((item) => item.quantity > 0),
    );

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    showToast("Produit retire du panier");
  };

  const clearCart = () => {
    setCart([]);
    setCheckoutMessage("Panier vide.");
    setPaymentSuccess(false);
    showToast("Panier vide");
  };

  const handleCheckout = () => {
    setCheckoutOpen(true);
    setPaymentSuccess(false);
    if (cart.length === 0) {
      setCheckoutMessage("Ajoute au moins un produit avant le checkout.");
    } else {
      setCheckoutMessage("Section paiement fictif ouverte.");
    }
    scrollToSection("checkout");
  };

  const updateCheckoutField = (
    field:
      | "name"
      | "email"
      | "cardNumber"
      | "expiry"
      | "cvc"
      | "country"
      | "city"
      | "zip"
      | "paymentMethod",
    value: string,
  ) => {
    setCheckoutForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePaymentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (cart.length === 0) {
      setCheckoutMessage("Ajoute un produit au panier avant de payer.");
      return;
    }

    const allFieldsFilled = Object.values(checkoutForm).every(
      (value) => value.trim().length > 0,
    );
    if (!allFieldsFilled) {
      setPaymentSuccess(false);
      setCheckoutMessage("Merci de remplir tous les champs du checkout.");
      return;
    }

    setPaymentSuccess(true);
    setCheckoutMessage("Paiement fictif réussi");
    setCart([]);
    showToast("Paiement fictif confirme");
    setCheckoutForm({
      name: "",
      email: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
      country: "",
      city: "",
      zip: "",
      paymentMethod: "card",
    });
  };

  return (
    <div className="min-h-screen bg-[#06040f] text-zinc-100 selection:bg-violet-500/40">
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05030c]">
          <div className="text-center">
            <div className="mx-auto mb-4 h-14 w-14 animate-spin rounded-full border-4 border-violet-300/30 border-t-violet-400" />
            <p className="animate-pulse text-sm tracking-[0.2em] text-violet-200 uppercase">
              Kendira & MiniHack Loading
            </p>
          </div>
        </div>
      )}

      {toastVisible && (
        <div className="fixed right-4 top-20 z-[90] rounded-xl border border-violet-300/40 bg-[#1a0d2f]/95 px-4 py-3 text-sm shadow-[0_0_30px_-6px_rgba(167,139,250,0.95)] backdrop-blur">
          {toastText}
        </div>
      )}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-violet-600/35 blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-fuchsia-600/30 blur-3xl" />
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle absolute h-1.5 w-1.5 rounded-full bg-violet-300/70"
            style={{
              top: particle.top,
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <header className="sticky top-0 z-50 border-b border-violet-500/25 bg-[#090612]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 text-left text-lg font-bold tracking-wide"
          >
            <span className="relative h-9 w-9 overflow-hidden rounded-lg border border-violet-300/35 bg-black/30">
              <img src="/images/logo.png" alt="Logo" className="w-full h-full object-cover" />
            </span>
            Kendira &amp; <span className="text-violet-400">MiniHack</span>
          </button>

          <button
            type="button"
            className="group flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-lg border border-violet-400/30 md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Ouvrir le menu mobile"
          >
            <span className="h-0.5 w-5 bg-violet-200 transition group-hover:w-6" />
            <span className="h-0.5 w-5 bg-violet-200 transition group-hover:w-4" />
            <span className="h-0.5 w-5 bg-violet-200 transition group-hover:w-6" />
          </button>

          <div className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <button type="button" onClick={() => scrollToSection("hero")} className="hover:text-violet-300">
              Hero
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("produits")}
              className="hover:text-violet-300"
            >
              Produits
            </button>
            <button type="button" onClick={() => scrollToSection("avis")} className="hover:text-violet-300">
              Avis
            </button>
            <button type="button" onClick={() => scrollToSection("faq")} className="hover:text-violet-300">
              FAQ
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("panier")}
              className="rounded-full border border-violet-400/35 bg-violet-500/10 px-4 py-2 transition hover:border-violet-300 hover:bg-violet-500/20"
            >
              Panier <span className="font-semibold text-violet-300">{animatedCartCount}</span>
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="mx-4 mb-4 space-y-2 rounded-xl border border-violet-400/25 bg-[#140b25]/95 p-4 md:hidden">
            <button type="button" onClick={() => scrollToSection("hero")} className="block text-sm hover:text-violet-300">
              Hero
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("produits")}
              className="block text-sm hover:text-violet-300"
            >
              Produits
            </button>
            <button type="button" onClick={() => scrollToSection("avis")} className="block text-sm hover:text-violet-300">
              Avis
            </button>
            <button type="button" onClick={() => scrollToSection("faq")} className="block text-sm hover:text-violet-300">
              FAQ
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("panier")}
              className="mt-2 w-full rounded-lg border border-violet-400/35 bg-violet-500/15 px-4 py-2 text-sm"
            >
              Aller au panier ({animatedCartCount})
            </button>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <section
          id="hero"
          className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-950/70 via-[#130a26] to-[#0b0816] px-6 py-12 shadow-[0_0_80px_-12px_rgba(139,92,246,0.95)] sm:px-10"
        >
          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl animate-fade-in-up">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="badge-glow inline-flex rounded-full border border-violet-300/40 bg-violet-500/20 px-3 py-1 text-xs text-violet-100">
                  Premium UI
                </span>
                <span className="badge-glow inline-flex rounded-full border border-fuchsia-300/40 bg-fuchsia-500/20 px-3 py-1 text-xs text-fuchsia-100">
                  Legal Gaming
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
                Kendira &amp; MiniHack: mode compétitif activé.
              </h1>
              <p className="mt-4 max-w-2xl text-zinc-300 sm:text-lg">
                Animations fluides, particules, panier interactif et checkout realiste.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() =>
                      setSelectedPlans((prev) => ({ ...prev, [selectedProductId]: plan.id }))
                    }
                    className={`rounded-lg border px-3 py-2 text-sm transition-all duration-300 ${
                      selectedProductPlan.id === plan.id
                        ? "scale-[1.03] border-violet-300 bg-violet-500/30 text-white shadow-[0_0_25px_-8px_rgba(167,139,250,1)]"
                        : "border-violet-400/30 bg-violet-500/10 text-zinc-200 hover:border-violet-300 hover:bg-violet-500/20"
                    }`}
                  >
                    {plan.label} <span className="ml-1 text-[10px] text-violet-200">({plan.badge})</span>
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <p className="text-lg">
                  Prix: <span className="font-bold text-violet-300">{selectedUnitPrice} EUR</span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={decreaseSelectionQty}
                    className="h-9 w-9 rounded-lg border border-violet-400/45 bg-black/20 transition hover:border-violet-200"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold">{selectedQuantity}</span>
                  <button
                    type="button"
                    onClick={increaseSelectionQty}
                    className="h-9 w-9 rounded-lg border border-violet-400/45 bg-black/20 transition hover:border-violet-200"
                  >
                    +
                  </button>
                </div>
                <p className="text-sm text-zinc-300">
                  Sous-total selection:{" "}
                  <span className="font-semibold text-violet-200">{selectedLinePrice} EUR</span>
                </p>
              </div>

              <button
                type="button"
                onClick={addToCart}
                className="mt-6 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(167,139,250,1)] transition-all hover:-translate-y-0.5 hover:bg-violet-400"
              >
                Add to Cart
              </button>
            </div>

            <div className="rounded-2xl border border-violet-400/25 bg-black/25 p-4">
              <div className="relative mb-4 h-56 overflow-hidden rounded-xl border border-violet-300/30 sm:h-64">
                <img src="/images/hero.png" alt="Hero" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="text-sm font-semibold text-white">{activeImage.title}</p>
                  <p className="text-xs text-violet-100/90">{activeImage.subtitle}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {showcaseImages.map((image) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActiveImageId(image.id)}
                    className={`relative h-14 overflow-hidden rounded-lg border ${
                      activeImageId === image.id
                        ? "border-violet-200 ring-2 ring-violet-300/50"
                        : "border-violet-500/30"
                    }`}
                    aria-label={`Choisir la miniature ${image.title}`}
                  >
                    <img src={image.src} alt={image.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-violet-400/25 bg-black/20">
          <div className="relative h-44 sm:h-56">
            <img src="/images/banner.png" alt="Bannière" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#08040f]/85 via-[#120826]/55 to-[#08040f]/85" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="px-4 text-center text-base font-semibold text-violet-100 sm:text-xl">
                Ecosysteme BO7 premium: performance, training et setup competiteur
              </p>
            </div>
          </div>
        </section>

        <section id="produits" className="mt-16">
          <div className="mb-6">
            <h2 className="text-2xl font-bold sm:text-3xl">Produits</h2>
            <p className="text-sm text-zinc-400">Hover premium, badges animes et actions directes.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => {
              const productPlan = getPlanForProduct(product.id);
              const productPrice = getPriceForProduct(product.id);
              const isSelected = selectedProductId === product.id;
              return (
                <article
                  key={product.id}
                  className={`group rounded-2xl border p-5 transition-all duration-300 ${
                    isSelected
                      ? "border-violet-300 bg-violet-900/20 shadow-[0_0_35px_-12px_rgba(167,139,250,1)]"
                      : "border-violet-500/20 bg-[#120a20] hover:-translate-y-1 hover:border-violet-300/70 hover:shadow-[0_0_35px_-12px_rgba(167,139,250,0.9)]"
                  }`}
                >
                  <div className="mb-4 h-36 overflow-hidden rounded-xl border border-violet-300/25 bg-black/20">
                    <img
                      src={product.imageSrc}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs text-violet-300">{product.category}</span>
                    <span className="badge-glow rounded-full border border-violet-300/35 bg-violet-500/20 px-2 py-0.5 text-[10px] text-violet-100">
                      Premium
                    </span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold">{product.title}</h3>
                  <p className="mt-2 min-h-16 text-sm text-zinc-400">{product.description}</p>
                  <p className="mt-4 text-xl font-bold text-violet-200">{productPrice} EUR</p>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProductId(product.id);
                        setOpenDurationProductId((prev) =>
                          prev === product.id ? null : product.id,
                        );
                      }}
                      className="rounded-lg border border-violet-400/35 px-3 py-2 text-sm transition hover:border-violet-300"
                    >
                      Choisir
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProductId(product.id);
                        addSpecificProductToCart(product.id);
                      }}
                      className="rounded-lg border border-violet-400/35 bg-violet-500/20 px-3 py-2 text-sm transition hover:bg-violet-500/35"
                    >
                      Add to Cart
                    </button>
                  </div>
                  {openDurationProductId === product.id && (
                    <div className="mt-3 rounded-xl border border-violet-400/30 bg-black/30 p-3">
                      <p className="mb-2 text-xs text-violet-200">Plan</p>
                      <div className="flex flex-wrap gap-2">
                        {plans.map((plan) => (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => {
                              setSelectedProductId(product.id);
                              setSelectedPlans((prev) => ({ ...prev, [product.id]: plan.id }));
                            }}
                            className={`rounded-lg border px-2.5 py-1.5 text-xs transition ${
                              productPlan.id === plan.id
                                ? "border-violet-300 bg-violet-500/25 text-violet-100"
                                : "border-violet-400/35 bg-black/20 text-zinc-300 hover:border-violet-300"
                            }`}
                          >
                            {plan.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="panier" className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-violet-500/20 bg-[#10091d] p-6 shadow-[0_0_50px_-18px_rgba(167,139,250,0.9)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Panier</h2>
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-violet-300/40 bg-violet-500/15 px-3 py-1 text-xs">
                  Compteur: <strong>{animatedCartCount}</strong>
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-lg border border-violet-400/35 px-3 py-2 text-sm hover:border-violet-300"
                >
                  Vider le panier
                </button>
              </div>
            </div>

            {cart.length === 0 ? (
              <p className="rounded-xl border border-dashed border-violet-400/35 p-4 text-sm text-zinc-400">
                Aucun produit dans le panier.
              </p>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-xl border border-violet-500/20 bg-black/20 p-3 transition hover:border-violet-300/40"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-xs text-zinc-400">
                          Plan: {item.planLabel} - {item.unitPrice} EUR / unite
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="rounded-lg border border-violet-400/35 px-2.5 py-1.5 text-xs hover:border-violet-300"
                      >
                        Retirer
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decreaseCartQty(item.key)}
                        className="h-8 w-8 rounded-lg border border-violet-400/35"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => increaseCartQty(item.key)}
                        className="h-8 w-8 rounded-lg border border-violet-400/35"
                      >
                        +
                      </button>
                      <p className="ml-auto text-sm font-semibold text-violet-200">
                        {item.quantity * item.unitPrice} EUR
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside
            id="checkout"
            className="rounded-2xl border border-violet-400/25 bg-gradient-to-b from-[#1a0d2f] to-[#10091e] p-6 shadow-[0_0_50px_-16px_rgba(168,85,247,1)]"
          >
            <h2 className="text-2xl font-bold">Checkout</h2>
            <p className="mt-1 text-sm text-zinc-300">Experience de paiement plus realiste.</p>

            <div className="mt-5 space-y-2 rounded-xl border border-violet-300/25 bg-black/25 p-4 text-sm">
              <div className="flex justify-between text-zinc-300">
                <span>Articles</span>
                <span>{cartCount}</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>Sous-total</span>
                <span>{subtotal.toFixed(2)} EUR</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>TVA (20%)</span>
                <span>{vat.toFixed(2)} EUR</span>
              </div>
              <div className="flex justify-between border-t border-violet-300/20 pt-2 text-base font-bold">
                <span>Total</span>
                <span className="text-violet-300">{total.toFixed(2)} EUR</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-5 w-full rounded-xl bg-violet-500 px-4 py-3 font-semibold transition hover:bg-violet-400"
            >
              Checkout
            </button>

            {checkoutOpen && (
              <div className="mt-4 space-y-3">
                <form
                  onSubmit={handlePaymentSubmit}
                  className="space-y-3 rounded-lg border border-violet-400/35 bg-black/35 p-4"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateCheckoutField("paymentMethod", "card")}
                      className={`rounded-lg border px-2 py-2 text-xs ${
                        checkoutForm.paymentMethod === "card"
                          ? "border-violet-300 bg-violet-500/25"
                          : "border-violet-300/20"
                      }`}
                    >
                      Carte
                    </button>
                    <button
                      type="button"
                      onClick={() => updateCheckoutField("paymentMethod", "paypal")}
                      className={`rounded-lg border px-2 py-2 text-xs ${
                        checkoutForm.paymentMethod === "paypal"
                          ? "border-violet-300 bg-violet-500/25"
                          : "border-violet-300/20"
                      }`}
                    >
                      PayPal fictif
                    </button>
                  </div>
                  <input
                    type="text"
                    value={checkoutForm.name}
                    onChange={(event) => updateCheckoutField("name", event.target.value)}
                    placeholder="Nom complet"
                    className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                  />
                  <input
                    type="email"
                    value={checkoutForm.email}
                    onChange={(event) => updateCheckoutField("email", event.target.value)}
                    placeholder="Email"
                    className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                  />
                  <input
                    type="text"
                    value={checkoutForm.cardNumber}
                    onChange={(event) => updateCheckoutField("cardNumber", event.target.value)}
                    placeholder="Numéro de carte"
                    className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={checkoutForm.expiry}
                      onChange={(event) => updateCheckoutField("expiry", event.target.value)}
                      placeholder="Expiration (MM/AA)"
                      className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                    />
                    <input
                      type="text"
                      value={checkoutForm.cvc}
                      onChange={(event) => updateCheckoutField("cvc", event.target.value)}
                      placeholder="CVC"
                      className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={checkoutForm.country}
                      onChange={(event) => updateCheckoutField("country", event.target.value)}
                      placeholder="Pays"
                      className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                    />
                    <input
                      type="text"
                      value={checkoutForm.city}
                      onChange={(event) => updateCheckoutField("city", event.target.value)}
                      placeholder="Ville"
                      className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                    />
                    <input
                      type="text"
                      value={checkoutForm.zip}
                      onChange={(event) => updateCheckoutField("zip", event.target.value)}
                      placeholder="Code postal"
                      className="w-full rounded-lg border border-violet-300/25 bg-black/20 px-3 py-2 text-sm outline-none ring-violet-400 transition focus:ring-2"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl border border-violet-300/40 bg-violet-500/25 px-4 py-2.5 font-semibold transition hover:bg-violet-500/35"
                  >
                    Valider le paiement
                  </button>
                </form>
                <div
                  className={`rounded-lg border p-3 text-sm ${
                    paymentSuccess
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-violet-400/35 bg-violet-500/10"
                  }`}
                >
                  {checkoutMessage}
                </div>
              </div>
            )}
          </aside>
        </section>

        <section id="avis" className="mt-16">
          <h2 className="text-2xl font-bold sm:text-3xl">Avis Clients</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-violet-500/20 bg-[#120a21]/90 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-violet-300/50 hover:shadow-[0_0_30px_-10px_rgba(167,139,250,0.95)]"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/30 text-sm font-bold">
                    ★
                  </div>
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-xs text-zinc-400">{review.role}</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-300">{review.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="mt-16">
          <h2 className="text-2xl font-bold sm:text-3xl">FAQ</h2>
          <div className="mt-5 space-y-3">
            {faqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="rounded-xl border border-violet-500/20 bg-[#10091d] p-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId((prev) => (prev === item.id ? null : item.id))}
                    className="flex w-full items-center justify-between text-left font-semibold text-zinc-100"
                  >
                    <span>{item.q}</span>
                    <span>{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen && <p className="mt-2 text-sm text-zinc-400">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <style jsx global>{`
        .particle {
          animation-name: particleFloat;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .badge-glow {
          animation: badgePulse 2.8s ease-in-out infinite;
        }
        @keyframes particleFloat {
          0% {
            transform: translateY(0px) scale(1);
            opacity: 0.15;
          }
          50% {
            transform: translateY(-22px) scale(1.25);
            opacity: 0.9;
          }
          100% {
            transform: translateY(0px) scale(1);
            opacity: 0.2;
          }
        }
        @keyframes badgePulse {
          0%,
          100% {
            box-shadow: 0 0 0 rgba(167, 139, 250, 0.35);
          }
          50% {
            box-shadow: 0 0 24px rgba(167, 139, 250, 0.85);
          }
        }
      `}</style>
    </div>
  );
}
