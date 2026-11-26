import Link from "next/link";
import { XCircle } from "lucide-react";

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F3F3F0] flex items-center justify-center px-6">
      <div className="max-w-md w-full border border-[#222] bg-[#0A0A0A] p-10 text-center space-y-6">
        <XCircle className="w-12 h-12 text-[#888] mx-auto" />
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#888] block">
          Checkout Cancelled
        </span>
        <h1 className="font-serif text-3xl font-light">
          Payment Was Not Completed
        </h1>
        <p className="text-xs text-[#888] leading-relaxed">
          No funds were captured. You may return to the Leruo Lux Scents boutique at any time to complete your purchase.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block border border-[#333] hover:border-[#D4AF37] text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 transition-all"
          >
            Back To Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
