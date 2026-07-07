import { useState } from "react";
import { Link } from "react-router"; // 🌟 ADICIONADO ESSE IMPORT PARA CORRIGIR O ERRO
import { Truck, Search, ExternalLink, ShieldCheck, HelpCircle } from "lucide-react";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

export function OrderTrackingPage() {
  const [trackingCode, setTrackingCode] = useState("");

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;

    // Redireciona diretamente para o site oficial da USPS com o código de rastreamento inserido
    const uspsUrl = `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(trackingCode.trim())}`;
    window.open(uspsUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="bg-[#FFF3EB] min-h-screen pt-44 md:pt-60 pb-24 text-[#482D1D]" style={fontStyle}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Header Section */}
        <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
          <p className="text-[10px] tracking-[0.35em] text-[#7B4F2E] uppercase font-bold">
            Logistics & Delivery
          </p>
          <h1 className="text-3xl sm:text-4xl font-light tracking-wide text-gray-900 uppercase">
            Order Tracking
          </h1>
          <div className="h-px w-12 bg-[#482D1D]/30 mx-auto my-1" />
          <p className="text-xs text-[#7B4F2E]/80 leading-relaxed font-light">
            Enter your signature shipping identifier below to map your luxury parcel's lifecycle journey via our official logistics partner, USPS.
          </p>
        </div>

        {/* Core Tracking Form Card */}
        <div className="bg-[#FEF4DF] border border-[#482D1D]/10 rounded-2xl p-6 sm:p-10 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-[#482D1D]/5 pb-4 select-none">
            <div className="p-2 bg-[#482D1D]/5 rounded-xl text-[#482D1D]">
              <Truck className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">USPS Carrier Gateway</h3>
              <p className="text-[11px] text-[#7B4F2E]/70 font-light">Real-time transit updates for regional & international deliveries.</p>
            </div>
          </div>

          <form onSubmit={handleTrackSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="tracking-input" className="text-[10px] uppercase font-bold tracking-wider text-[#7B4F2E]">
                Tracking Number or Waybill ID
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 flex items-center bg-white border border-[#482D1D]/15 focus-within:border-[#482D1D]/40 rounded-xl px-4 py-3 transition-all">
                  <input
                    id="tracking-input"
                    type="text"
                    required
                    placeholder="e.g., 9400 1000 0000 0000 0000 00"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    className="bg-transparent text-sm text-[#482D1D] placeholder:text-[#482D1D]/30 outline-none w-full pr-2 font-light tracking-wide uppercase"
                  />
                  <Search className="h-4 w-4 text-[#482D1D]/40 flex-shrink-0" />
                </div>
                <button
                  type="submit"
                  className="bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-black/90 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm flex-shrink-0 sm:w-auto w-full"
                >
                  Track Package <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </form>

          {/* Guidelines / Helper Tray */}
          <div className="bg-[#FFF3EB]/60 rounded-xl p-4 border border-[#482D1D]/5 text-[11px] leading-relaxed font-light text-[#7B4F2E]/90 space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-[#482D1D] text-[10px] uppercase tracking-wider mb-0.5">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Where can I find my tracking ID?</span>
            </div>
            <p>You can locate your custom shipment tracking sequence inside the order confirmation invoice sent to your email, or by logging into your <Link to="/auth" className="underline hover:text-[#482D1D] font-medium">Sedena Account</Link>.</p>
            <p className="text-[10px] text-[#482D1D]/50 italic pt-1">
              *Note: It may take up to 24 hours after full dispatch fulfillment for initial carrier tracking metrics to reflect online.
            </p>
          </div>
        </div>

        {/* Trust Safeguards Banner strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs select-none">
          <div className="flex items-center gap-3 p-4 bg-[#FEF4DF]/50 border border-[#482D1D]/5 rounded-xl">
            <ShieldCheck className="h-5 w-5 text-[#482D1D] flex-shrink-0" />
            <div className="flex flex-col">
              <span className="font-bold uppercase tracking-wide text-[10px]">End-to-End Insurance</span>
              <span className="text-[11px] text-[#7B4F2E]/80 font-light">All standard parcels are fully insured against transit damage or loss liabilities.</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-[#FEF4DF]/50 border border-[#482D1D]/5 rounded-xl">
            <HelpCircle className="h-5 w-5 text-[#482D1D] flex-shrink-0" />
            <div className="flex flex-col">
              <span className="font-bold uppercase tracking-wide text-[10px]">Need Concierge Support?</span>
              <span className="text-[11px] text-[#7B4F2E]/80 font-light">Delivery stalled? Connect seamlessly with our dedicated live support staff.</span>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}