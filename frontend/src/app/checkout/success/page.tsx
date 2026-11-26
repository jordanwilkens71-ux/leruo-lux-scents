import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F3F3F0] flex items-center justify-center px-6">
      <div className="max-w-md w-full border border-[#222] bg-[#0A0A0A] p-10 text-center space-y-6">
        <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] block">
          Payment Confirmed
        </span>
        <h1 className="font-serif text-3xl font-light">
          Thank You For Your Order
        </h1>
        <p className="text-xs text-[#888] leading-relaxed">
          Your PayFast transaction has been verified. Our fragrance artisans are preparing your Leruo Lux Scents order for dispatch.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block bg-[#D4AF37] hover:bg-[#b89628] text-black text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 transition-all"
          >
            Return To Boutique
          </Link>
        </div>
      </div>
    </div>
  );
}
