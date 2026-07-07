import { useState } from "react";
import { RefreshCw, CheckCircle2, ShieldCheck, Mail, ArrowRight, HelpCircle, FileText } from "lucide-react";
import { Link } from "react-router";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

export function ReturnsExchangesPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim() || !email.trim()) return;
    
    // Simula a inicialização do processo de logística reversa
    setIsSubmitted(true);
  };

  return (
    <main className="bg-[#FFFFFF] min-h-screen pt-44 md:pt-60 pb-24 text-[#482D1D]" style={fontStyle}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Header Section */}
        <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
          <p className="text-[10px] tracking-[0.35em] text-[#7B4F2E] uppercase font-bold">
            Customer Care Service
          </p>
          <h1 className="text-3xl sm:text-4xl font-light tracking-wide text-gray-900 uppercase">
            Returns & Exchanges
          </h1>
          <div className="h-px w-12 bg-[#482D1D]/30 mx-auto my-1" />
          <p className="text-xs text-[#7B4F2E]/80 leading-relaxed font-light">
            We want you to love your Sedena bag. If it's not a perfect match, our streamlined reverse logistics return workflow ensures a seamless transition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Left Block: Core Return Policies */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-[#FEF4DF]/50 border border-[#482D1D]/10 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 border-b border-[#482D1D]/5 pb-2">
                Our Policy Guidelines
              </h3>
              
              <div className="space-y-3 text-[11px] leading-relaxed font-light text-[#7B4F2E]">
                <div className="flex gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#482D1D] flex-shrink-0 mt-0.5" />
                  <span><strong className="font-semibold text-gray-900">30-Day Window:</strong> Returns or exchanges must be initiated within 30 days of arrival delivery.</span>
                </div>
                <div className="flex gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#482D1D] flex-shrink-0 mt-0.5" />
                  <span><strong className="font-semibold text-gray-900">Pristine Condition:</strong> Merchandise must be unused, unwashed, and inside original editorial dust bag packaging.</span>
                </div>
                <div className="flex gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#482D1D] flex-shrink-0 mt-0.5" />
                  <span><strong className="font-semibold text-gray-900">Free Exchanges:</strong> Complimentary reverse label waybills are provided for all regional item exchanges.</span>
                </div>
              </div>
            </div>

            <div className="bg-[#FEF4DF]/50 border border-[#482D1D]/5 rounded-xl p-4 flex items-center gap-3 text-xs">
              <ShieldCheck className="h-5 w-5 text-[#482D1D] flex-shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="font-bold uppercase text-[9px] tracking-wider">Secure Refunds</span>
                <span className="text-[10px] text-[#7B4F2E]/80 font-light mt-0.5">Credited to original payout nodes within 5 business routing days.</span>
              </div>
            </div>
          </div>

          {/* Right Block: Interactive Request Form Stage */}
          <div className="md:col-span-2">
            {!isSubmitted ? (
              <div className="bg-[#FEF4DF] border border-[#482D1D]/10 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-5">
                <div className="flex items-center gap-3 border-b border-[#482D1D]/5 pb-3 select-none">
                  <div className="p-2 bg-[#482D1D]/5 rounded-xl text-[#482D1D]">
                    <RefreshCw className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">Start a Return or Exchange</h3>
                    <p className="text-[11px] text-[#7B4F2E]/70 font-light">Lookup your verification credentials to print a return shipping label.</p>
                  </div>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="order-id" className="text-[10px] uppercase font-bold tracking-wider text-[#7B4F2E]">
                      Order Reference ID
                    </label>
                    <input
                      id="order-id"
                      type="text"
                      required
                      placeholder="e.g., SED-00000-US"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      className="bg-white border border-[#482D1D]/15 focus:border-[#482D1D]/40 rounded-xl px-4 py-2.5 text-sm text-[#482D1D] placeholder:text-[#482D1D]/30 outline-none w-full font-light uppercase tracking-wide"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="email-address" className="text-[10px] uppercase font-bold tracking-wider text-[#7B4F2E]">
                      Associated Email Address
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-white border border-[#482D1D]/15 focus:border-[#482D1D]/40 rounded-xl px-4 py-2.5 text-sm text-[#482D1D] placeholder:text-[#482D1D]/30 outline-none w-full font-light"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-black text-white text-center py-3 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black/90 transition-colors mt-2 cursor-pointer shadow-sm flex items-center justify-center gap-1"
                  >
                    Look Up Order <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            ) : (
              /* Success Confirmation Card Stage */
              <div className="bg-[#FEF4DF] border border-[#482D1D]/10 rounded-2xl p-8 shadow-sm text-center flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-200">
                <div className="p-3 bg-green-50 text-green-700 rounded-full border border-green-200 mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-md font-bold uppercase tracking-wide text-gray-900">Return Portal Link Dispatched</h3>
                <p className="text-xs text-[#7B4F2E] font-light max-w-sm mt-2 leading-relaxed">
                  We have verified order record <span className="font-mono font-medium text-gray-900">{orderNumber.toUpperCase()}</span>. A dynamic reverse label authorization link and QR routing matrix have been forwarded to <span className="font-medium text-gray-900">{email}</span>.
                </p>
                
                <div className="border-t border-[#482D1D]/10 w-full mt-6 pt-5 flex flex-col sm:flex-row gap-3 justify-center">
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2 border border-[#482D1D]/20 text-[10px] uppercase font-bold tracking-widest text-[#7B4F2E] hover:bg-[#482D1D]/5 transition-colors rounded-lg cursor-pointer"
                  >
                    Go Back
                  </button>
                  <Link 
                    to="/"
                    className="px-5 py-2 bg-black text-white text-[10px] uppercase font-bold tracking-widest rounded-lg hover:bg-black/90 transition-colors block"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            )}

            {/* Help / FAQ Segment */}
            <div className="mt-6 bg-[#FEF4DF]/30 border border-[#482D1D]/5 rounded-xl p-4 text-[11px] font-light text-[#7B4F2E] flex gap-3 items-start">
              <HelpCircle className="h-4 w-4 text-[#482D1D] flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold text-[#482D1D] block uppercase text-[10px] tracking-wider">Need Custom Assistance?</span>
                <p>If you're facing any tracking matching payload complications, or bought items via our <a href="https://www.amazon.com/" target="_blank" rel="noopener noreferrer" className="underline font-medium hover:text-[#482D1D]">Amazon Store</a>, please connect via email at <span className="font-medium text-gray-900">support@sedena.com</span> for direct manual label manifest ticketing.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}