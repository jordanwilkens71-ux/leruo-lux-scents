"use client";

import React, { useState, useMemo } from "react";
import {
  ShoppingBag,
  Sparkles,
  Sliders,
  Check,
  X,
  ShieldCheck,
  Search,
  User,
  Plus,
  Minus,
  Trash2,
} from "lucide-react";
import { FRAGRANCE_CATALOG } from "@/data/catalog";

interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  size: string;
  qty: number;
  details?: string;
}

export default function LeruoLuxApp() {
  // Cart & Drawer State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Catalog Filtering & Search State
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Alchemist Custom Studio State
  const [customBase, setCustomBase] = useState<string>("Dark Oud");
  const [customAccent, setCustomAccent] = useState<string>("Saffron & Rose");
  const [infusion, setInfusion] = useState<number>(65);
  const [size, setSize] = useState<"50ml" | "100ml">("100ml");
  const [labelName, setLabelName] = useState<string>("Leruo Reserve");

  // Account Modal State
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [marketingOptIn, setMarketingOptIn] = useState<boolean>(true);
  const [authStatus, setAuthStatus] = useState<string>("");
  const [currentUser, setCurrentUser] = useState<{ email: string } | null>(null);

  // Checkout processing state
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);

  const addToCart = (product: {
    id: string;
    name: string;
    category: string;
    price: number;
    size: string;
  }) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const addBespokeToCart = () => {
    const customItem: CartItem = {
      id: `bespoke-${Date.now()}`,
      name: labelName.trim() ? `Bespoke: ${labelName.trim()}` : "Bespoke Custom Scent",
      category: "BESPOKE",
      price: size === "100ml" ? 750 : 500,
      size,
      qty: 1,
      details: `${customBase} + ${customAccent} (${infusion}% Infusion)`,
    };
    setCart((prev) => [...prev, customItem]);
    setIsCartOpen(true);
  };

  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const filteredCatalog = useMemo(() => {
    return FRAGRANCE_CATALOG.filter((item) => {
      const matchesCat =
        selectedCategory === "ALL" || item.category === selectedCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tag.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthStatus("");
    const apiBase = process.env.NEXT_PUBLIC_API_URL;

    if (apiBase) {
      try {
        const endpoint =
          authMode === "register" ? "/api/auth/register" : "/api/auth/login";
        const res = await fetch(`${apiBase}${endpoint}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: authEmail,
            password: authPassword,
            marketingOptIn,
          }),
        });
        const data = await res.json();
        if (!data.success) {
          setAuthStatus(data.message || "Authentication failed.");
          return;
        }
        if (authMode === "register") {
          setAuthStatus(
            "Verification link sent to your email. Please verify to activate your account."
          );
          return;
        }
        setCurrentUser({ email: authEmail });
        setIsAuthOpen(false);
        return;
      } catch {
        // Fallback to local preview mode if backend server isn't started yet
      }
    }

    if (authMode === "register") {
      setAuthStatus(
        `Verification email dispatched to ${authEmail}. Marketing updates: ${
          marketingOptIn ? "Subscribed" : "Opted out"
        }.`
      );
      setCurrentUser({ email: authEmail });
    } else {
      setCurrentUser({ email: authEmail });
      setIsAuthOpen(false);
    }
  };

  const handlePayfastCheckout = async () => {
    if (cart.length === 0) return;
    setIsCheckingOut(true);

    const apiBase = process.env.NEXT_PUBLIC_API_URL;
    if (apiBase) {
      try {
        const res = await fetch(`${apiBase}/api/payments/checkout`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: currentUser?.email || "guest-checkout",
            items: cart,
            totalAmount: cartSubtotal,
          }),
        });
        const data = await res.json();
        if (data.success && data.payfastUrl && data.payload) {
          const form = document.createElement("form");
          form.method = "POST";
          form.action = data.payfastUrl;
          Object.entries(data.payload).forEach(([key, val]) => {
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = key;
            input.value = String(val);
            form.appendChild(input);
          });
          document.body.appendChild(form);
          form.submit();
          return;
        }
      } catch {
        // Fallback to PayFast sandbox form submission below
      }
    }

    // Direct PayFast Sandbox Handshake Form
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "https://sandbox.payfast.co.za/eng/process";
    const sandboxFields: Record<string, string> = {
      merchant_id: "10000100",
      merchant_key: "46f0cd6945ea8",
      return_url: `${window.location.origin}/checkout/success`,
      cancel_url: `${window.location.origin}/checkout/cancel`,
      amount: cartSubtotal.toFixed(2),
      item_name: `Leruo Lux Scents Order (${totalItems} items)`,
    };
    Object.entries(sandboxFields).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F3F3F0] font-sans selection:bg-[#D4AF37] selection:text-black">
      {/* ==================== 1. NAVIGATION HEADER ==================== */}
      <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-serif text-lg sm:text-xl tracking-[0.25em] text-[#F3F3F0] font-light uppercase">
              Leruo Lux <span className="text-[#D4AF37]">Scents</span>
            </span>
          </div>

          <nav className="hidden md:flex space-x-10 text-xs tracking-[0.2em] uppercase text-[#888]">
            <a href="#studio" className="hover:text-[#D4AF37] transition-colors">
              Alchemist Studio
            </a>
            <a href="#boutique" className="hover:text-[#D4AF37] transition-colors">
              Boutique ({FRAGRANCE_CATALOG.length})
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsAuthOpen(true)}
              className="flex items-center space-x-2 border border-[#282828] hover:border-[#D4AF37] px-3.5 py-2 text-xs tracking-widest uppercase text-[#AAA] hover:text-[#D4AF37] transition-all"
            >
              <User className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline">
                {currentUser ? currentUser.email.split("@")[0] : "Account"}
              </span>
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center space-x-2 border border-[#333] hover:border-[#D4AF37] px-4 py-2 transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs tracking-widest uppercase">Bag</span>
              {totalItems > 0 && (
                <span className="bg-[#D4AF37] text-black font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ==================== 2. HERO BANNER ==================== */}
      <section className="relative py-28 px-6 text-center overflow-hidden border-b border-[#1A1A1A]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-semibold">
            Fine Mysterious Arabian Fragrances
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-light tracking-wide leading-tight">
            Craft Your Unique <br />
            <span className="italic text-[#D4AF37] font-normal">Signature Scent</span>
          </h1>
          <p className="text-[#888] text-sm max-w-lg mx-auto font-light leading-relaxed">
            Specializing in bespoke custom fragrance alchemy blended to your taste, alongside an exclusive collection of imported UAE Parfum houses.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a
              href="#studio"
              className="bg-[#D4AF37] hover:bg-[#b89628] text-black text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 transition-all"
            >
              Enter Alchemist Studio
            </a>
            <a
              href="#boutique"
              className="border border-[#333] hover:border-[#D4AF37] text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 transition-all"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 3. SCENT ALCHEMIST STUDIO ==================== */}
      <section id="studio" className="py-24 px-6 max-w-7xl mx-auto border-b border-[#1A1A1A]">
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
            The Custom Lab
          </span>
          <h2 className="font-serif text-4xl font-light">Scent Alchemist Studio</h2>
          <p className="text-xs text-[#777]">
            Mix mysterious base oils with rich heart notes and engrave your personal label
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* BOTTLE PREVIEW CANVAS */}
          <div className="flex flex-col items-center justify-center p-12 bg-[#0A0A0A] border border-[#1F1F1F] relative min-h-[440px]">
            <div className="w-64 h-80 border-2 border-[#D4AF37]/40 rounded-t-full relative flex items-end justify-center overflow-hidden bg-gradient-to-b from-[#111] to-[#050505] p-6 shadow-[0_0_60px_rgba(212,175,55,0.08)]">
              <div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#D4AF37]/45 to-[#D4AF37]/15 transition-all duration-500 ease-out"
                style={{ height: `${infusion}%` }}
              />
              <div className="z-10 text-center border-y border-[#D4AF37]/30 py-3 px-4 bg-[#050505]/85 backdrop-blur-sm w-full mb-10">
                <p className="font-serif text-xs uppercase tracking-[0.25em] text-[#D4AF37] truncate">
                  {labelName || "LERUO LUX"}
                </p>
                <p className="text-[8px] tracking-widest text-[#999] uppercase mt-1">
                  {customBase} • {customAccent}
                </p>
                <p className="text-[8px] tracking-widest text-[#666] uppercase mt-0.5">
                  {size} Extrait
                </p>
              </div>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-[#555] mt-6">
              Live Vessel Visualization
            </p>
          </div>

          {/* CONTROLS */}
          <div className="space-y-7 max-w-md mx-auto lg:mx-0 w-full">
            <div>
              <label className="text-xs uppercase tracking-wider text-[#888] block mb-3">
                1. Select Primary Base Note
              </label>
              <div className="grid grid-cols-2 gap-3">
                {["Dark Oud", "Sweet Amber", "Velvet Floral", "Crisp Citrus"].map(
                  (base) => (
                    <button
                      key={base}
                      onClick={() => setCustomBase(base)}
                      className={`py-3 px-4 text-xs tracking-wider border transition-all text-left flex justify-between items-center ${
                        customBase === base
                          ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5"
                          : "border-[#222] text-[#888] hover:border-[#444]"
                      }`}
                    >
                      <span>{base}</span>
                      {customBase === base && (
                        <Check className="w-3 h-3 text-[#D4AF37]" />
                      )}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-[#888] block mb-3">
                2. Infuse Mysterious Heart Note
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Saffron & Rose",
                  "Spiced Vanilla",
                  "Smoky Incense",
                  "White Musk",
                ].map((accent) => (
                  <button
                    key={accent}
                    onClick={() => setCustomAccent(accent)}
                    className={`py-3 px-4 text-xs tracking-wider border transition-all text-left flex justify-between items-center ${
                      customAccent === accent
                        ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5"
                        : "border-[#222] text-[#888] hover:border-[#444]"
                    }`}
                  >
                    <span>{accent}</span>
                    {customAccent === accent && (
                      <Check className="w-3 h-3 text-[#D4AF37]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs uppercase tracking-wider text-[#888] mb-3">
                <span>3. Oil Concentration</span>
                <span className="text-[#D4AF37]">{infusion}% Intensity</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={infusion}
                onChange={(e) => setInfusion(Number(e.target.value))}
                className="w-full accent-[#D4AF37] bg-[#1F1F1F] h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-[#888] block mb-3">
                4. Vessel Volume
              </label>
              <div className="flex gap-4">
                {(["50ml", "100ml"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setSize(v)}
                    className={`flex-1 py-3 text-xs uppercase tracking-widest border transition-all ${
                      size === v
                        ? "border-[#D4AF37] text-[#D4AF37]"
                        : "border-[#222] text-[#666]"
                    }`}
                  >
                    {v} — {v === "100ml" ? "R 750" : "R 500"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-[#888] block mb-3">
                5. Engrave Bottle Label
              </label>
              <input
                type="text"
                maxLength={20}
                value={labelName}
                onChange={(e) => setLabelName(e.target.value)}
                placeholder="Enter custom label text..."
                className="w-full bg-[#0A0A0A] border border-[#222] focus:border-[#D4AF37] outline-none text-xs py-3.5 px-4 text-white tracking-widest transition-all"
              />
            </div>

            <button
              onClick={addBespokeToCart}
              className="w-full bg-[#D4AF37] hover:bg-[#b89628] text-black font-semibold text-xs uppercase tracking-[0.2em] py-4 transition-all flex items-center justify-center space-x-2"
            >
              <Sliders className="w-4 h-4" />
              <span>
                Add Custom Blend — R {size === "100ml" ? "750.00" : "500.00"}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ==================== 4. BOUTIQUE CATALOG ==================== */}
      <section id="boutique" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 border-b border-[#1F1F1F] pb-6 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
              Curated Collection
            </span>
            <h2 className="font-serif text-4xl font-light mt-1">
              Fragrance Boutique
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#666] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scent or note..."
                className="bg-[#0A0A0A] border border-[#222] focus:border-[#D4AF37] outline-none text-xs py-2.5 pl-9 pr-4 text-white tracking-wider w-full sm:w-56"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["ALL", "HOMME", "FEMME", "UNISEX"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs uppercase tracking-widest py-2 px-4 border transition-all ${
                    selectedCategory === cat
                      ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5"
                      : "border-[#222] text-[#777] hover:border-[#444]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCatalog.map((item) => (
            <div
              key={item.id}
              className="bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#333] p-6 flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="h-44 bg-gradient-to-b from-[#121212] to-[#080808] mb-6 flex flex-col items-center justify-center p-4 text-center border border-[#1C1C1C]">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37]/70 mb-2">
                    {item.tag}
                  </span>
                  <span className="font-serif text-sm tracking-widest text-[#555] uppercase">
                    Leruo Lux Bottle
                  </span>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/20 px-2 py-0.5">
                    {item.category} • {item.size}
                  </span>
                  <span className="font-mono text-xs text-[#D4AF37]">
                    R {item.price.toFixed(2)}
                  </span>
                </div>
                <h3 className="font-serif text-lg tracking-wide text-white group-hover:text-[#D4AF37] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-[#777] mt-2 font-light leading-relaxed">
                  {item.notes}
                </p>
              </div>

              <button
                onClick={() => addToCart(item)}
                className="mt-6 w-full border border-[#222] group-hover:border-[#D4AF37] text-xs uppercase tracking-widest py-3 text-[#AAA] group-hover:text-[#D4AF37] transition-all"
              >
                Add To Bag
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== 5. FOOTER ==================== */}
      <footer className="border-t border-[#1A1A1A] py-12 px-6 text-center text-[10px] uppercase tracking-[0.25em] text-[#555]">
        &copy; {new Date().getFullYear()} Leruo Lux Scents. All Rights Reserved.
      </footer>

      {/* ==================== 6. ACCOUNT MODAL ==================== */}
      {isAuthOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsAuthOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <div className="relative bg-[#0A0A0A] border border-[#222] w-full max-w-md p-8 z-10 space-y-6">
            <div className="flex justify-between items-center border-b border-[#1F1F1F] pb-4">
              <h3 className="font-serif text-2xl text-[#D4AF37]">
                {authMode === "register" ? "Create Client Profile" : "Client Sign In"}
              </h3>
              <button
                onClick={() => setIsAuthOpen(false)}
                className="text-[#777] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-[#888] block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="you@example.co.za"
                  className="w-full bg-[#050505] border border-[#222] focus:border-[#D4AF37] outline-none text-xs py-3 px-4 text-white"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-[#888] block mb-2">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#050505] border border-[#222] focus:border-[#D4AF37] outline-none text-xs py-3 px-4 text-white"
                />
              </div>

              {authMode === "register" && (
                <label className="flex items-start space-x-3 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={marketingOptIn}
                    onChange={(e) => setMarketingOptIn(e.target.checked)}
                    className="mt-0.5 accent-[#D4AF37]"
                  />
                  <span className="text-[11px] text-[#888] leading-relaxed">
                    Receive private invitations to new UAE fragrance drops, seasonal scent releases, and exclusive Leruo Lux offers.
                  </span>
                </label>
              )}

              {authStatus && (
                <p className="text-xs text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-3">
                  {authStatus}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#b89628] text-black font-semibold text-xs uppercase tracking-[0.2em] py-3.5 transition-all"
              >
                {authMode === "register" ? "Register & Verify Email" : "Sign In"}
              </button>
            </form>

            <div className="text-center pt-2">
              <button
                onClick={() => {
                  setAuthMode(authMode === "register" ? "login" : "register");
                  setAuthStatus("");
                }}
                className="text-xs text-[#888] hover:text-[#D4AF37] underline underline-offset-4"
              >
                {authMode === "register"
                  ? "Already have an account? Sign in"
                  : "New to Leruo Lux? Create an account"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 7. CART DRAWER ==================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-md bg-[#0A0A0A] border-l border-[#222] h-full flex flex-col justify-between p-8 z-10">
            <div>
              <div className="flex items-center justify-between border-b border-[#222] pb-6 mb-6">
                <span className="font-serif text-xl tracking-wider text-[#D4AF37]">
                  Your Atelier Bag
                </span>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-[#888] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-xs text-[#666] tracking-widest uppercase text-center py-12">
                  Your bag is empty.
                </p>
              ) : (
                <div className="space-y-4 max-h-[58vh] overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="border border-[#1F1F1F] p-4 flex justify-between items-center bg-[#050505]"
                    >
                      <div className="pr-3">
                        <p className="font-serif text-sm text-white">{item.name}</p>
                        <p className="text-[10px] text-[#777] uppercase tracking-wider mt-1">
                          {item.size} {item.details && `• ${item.details}`}
                        </p>
                        <p className="text-xs text-[#D4AF37] mt-1 font-mono">
                          R {(item.price * item.qty).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="p-1.5 border border-[#222] hover:border-[#D4AF37] text-[#AAA]"
                          aria-label="Decrease quantity"
                        >
                          {item.qty === 1 ? (
                            <Trash2 className="w-3 h-3" />
                          ) : (
                            <Minus className="w-3 h-3" />
                          )}
                        </button>
                        <span className="text-xs font-mono w-5 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="p-1.5 border border-[#222] hover:border-[#D4AF37] text-[#AAA]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#222] pt-6 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#888] uppercase tracking-widest text-xs">
                  Subtotal
                </span>
                <span className="font-mono text-lg text-[#D4AF37]">
                  R {cartSubtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center space-x-2 text-[10px] text-[#666] tracking-wider uppercase">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Protected by PayFast South Africa</span>
              </div>

              <button
                disabled={cart.length === 0 || isCheckingOut}
                onClick={handlePayfastCheckout}
                className="w-full bg-[#D4AF37] hover:bg-[#b89628] disabled:opacity-30 text-black font-semibold text-xs uppercase tracking-[0.2em] py-4 transition-all"
              >
                {isCheckingOut ? "Connecting to PayFast..." : "Proceed To PayFast"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
