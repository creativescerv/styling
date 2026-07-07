import React, { useState } from "react";
import { MessageSquare, Mail, Instagram, Smile, Send, ShieldCheck, HelpCircle, FileText, RefreshCw } from "lucide-react";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

export function SupportPage() {
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackSubmitted(true);
  };

  // 🌟 TRIGGER: Dispatches a custom global browser window event that ChatWidget listens to
  const handleOpenLiveChatWidget = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("open-sedena-chat-widget"));
  };

  const faqs = [
    {
      q: "What is your return policy?",
      a: "We offer a 30-day hassle-free return window on all unused SEDENA items in their original packaging. Return shipping is free on standard US domestic exchanges."
    },
    {
      q: "How long does standard shipping take?",
      a: "Standard tracked domestic shipping takes between 3 to 5 business days. Orders exceeding $150 qualify automatically for free expedited premium delivery."
    },
    {
      q: "Are SEDENA products covered under warranty?",
      a: "Yes. Every single bag and functional accessory hardware piece across our catalog lines comes backed by a guaranteed 1-Year limited warranty against structural defects."
    },
    {
      q: "How should I clean my vegan leather bag?",
      a: "Simply wipe the surfaces gently using a clean, damp cloth and a drop of mild soap if necessary. Avoid harsh chemicals or submersing the premium metallic hardware adapters in deep water."
    }
  ];

  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-32 sm:pt-36 md:pt-60 pb-24 text-[#482D1D]" style={fontStyle}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Editorial Top Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-[10px] tracking-[0.35em] text-[#7B4F2E] uppercase font-medium">
            Boutique Care
          </p>
          <h1 className="text-4xl sm:text-5xl font-light tracking-wide text-gray-900">
            SEDENA Help Center
          </h1>
          <div className="h-px w-12 bg-[#482D1D]/30 mx-auto my-1" />
          <p className="text-xs sm:text-sm text-[#7B4F2E]/80 leading-relaxed font-light">
            Welcome to our premium concierge lounge. Whether you need immediate help tracking a shipment, adjusting modular clip straps, or filing a warranty setup, our team is at your disposal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDE: Direct Communication Gateways (7 Columns Spanning) */}
          <div className="md:col-span-7 space-y-6">
            <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-900 border-b border-[#482D1D]/10 pb-3">
              Direct Channels
            </h2>
            
            <div className="flex flex-col gap-3">
              {/* 🌟 CONNECTED: Replaced anchor path logic to run the look-up dispatch handler on click */}
              <button 
                onClick={handleOpenLiveChatWidget}
                className="w-full text-left flex items-center justify-between p-4 bg-white border border-[#482D1D]/10 rounded-2xl hover:border-[#482D1D]/30 transition-all group shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#FFEBDD] rounded-xl text-[#482D1D]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-gray-900 uppercase tracking-wide">Live Chat Concierge</span>
                    <span className="block text-[10px] text-gray-400 font-light mt-0.5">Average reply window: Under 2 minutes</span>
                  </div>
                </div>
                <span className="text-[8px] tracking-widest text-green-700 bg-green-50 px-2 py-1 rounded-full font-bold">ONLINE</span>
              </button>

              <a 
                href="mailto:support@sedena.com?subject=Store%20Inquiry" 
                className="flex items-center p-4 bg-white border border-[#482D1D]/10 rounded-2xl hover:border-[#482D1D]/30 transition-all group shadow-sm"
              >
                <div className="p-2 bg-[#FFEBDD] rounded-xl text-[#482D1D] mr-3">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-gray-900 uppercase tracking-wide">Email Ticketing Hub</span>
                  <span className="block text-[10px] text-gray-400 font-light mt-0.5">support@sedena.com · 24/7 client dispatch</span>
                </div>
              </a>

              <a 
                href="https://www.instagram.com/sedena_co/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center p-4 bg-white border border-[#482D1D]/10 rounded-2xl hover:border-[#482D1D]/30 transition-all group shadow-sm"
              >
                <div className="p-2 bg-[#FFEBDD] rounded-xl text-[#482D1D] mr-3">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-gray-900 uppercase tracking-wide">Direct Message on Socials</span>
                  <span className="block text-[10px] text-gray-400 font-light mt-0.5">@sedena_co · Open community lifestyle feed</span>
                </div>
              </a>
            </div>

            {/* Interactive Frequently Asked Accordion Stack */}
            <div className="pt-4 space-y-4">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-900 border-b border-[#482D1D]/10 pb-3 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#482D1D]" /> Common Inquiries
              </h2>
              <div className="space-y-2">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white/60 border border-[#482D1D]/5 rounded-xl overflow-hidden shadow-sm">
                    <button 
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full text-left p-4 flex items-center justify-between text-xs font-medium text-gray-900 hover:text-[#482D1D] transition-colors"
                    >
                      <span>{faq.q}</span>
                      <span className="text-sm font-light text-gray-400">{activeFaq === idx ? "−" : "+"}</span>
                    </button>
                    {activeFaq === idx && (
                      <div className="px-4 pb-4 text-[11px] text-gray-500 font-light leading-relaxed border-t border-gray-50 pt-2 animate-in fade-in duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Feedback Portal & Quick Policy Sheets (5 Columns Spanning) */}
          <div className="md:col-span-5 space-y-6">
            <h2 className="text-sm font-semibold tracking-wider uppercase text-gray-900 border-b border-[#482D1D]/10 pb-3">
              Store Experience
            </h2>

            {/* Feedback Mini-Form Box */}
            <div className="bg-white p-5 rounded-2xl border border-[#482D1D]/10 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-2 text-gray-900">
                <Smile className="h-4 w-4 text-[#482D1D]" />
                <span className="text-xs font-medium uppercase tracking-wider">Anonymously Share Feedback</span>
              </div>
              
              {!feedbackSubmitted ? (
                <form onSubmit={handleFeedbackSubmit} className="space-y-3">
                  <textarea 
                    rows={4}
                    required
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Tell us what you love or what we can improve across our storefront ecosystem..."
                    className="w-full bg-[#FFF3EB]/40 border border-[#482D1D]/15 rounded-xl p-3 text-xs text-[#482D1D] outline-none placeholder:text-[#7B4F2E]/50 focus:border-[#482D1D]/40 resize-none font-light leading-relaxed"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-[#482D1D] text-white text-xs uppercase tracking-wider py-3 rounded-xl hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5 font-medium"
                  >
                    Send Report <Send className="h-3 w-3" />
                  </button>
                </form>
              ) : (
                <div className="bg-green-50/60 border border-green-200/50 rounded-xl p-4 text-center animate-in fade-in duration-300">
                  <p className="text-xs text-green-800 font-medium tracking-wide uppercase">Thank you for your valuable feedback!</p>
                  <p className="text-[10px] text-green-700/80 font-light mt-1">Our customer operations teams analyze all user entries directly.</p>
                </div>
              )}
            </div>

            {/* Quick Policy Navigation Cards */}
            <div className="bg-white/40 border border-[#482D1D]/5 rounded-2xl p-4 space-y-3 shadow-sm">
              <span className="block text-[10px] tracking-widest font-semibold uppercase text-gray-400 mb-1">Boutique Documentation</span>
              <div className="flex flex-col gap-2.5 text-xs">
                <div className="flex items-center gap-2 text-[#7B4F2E] hover:text-[#482D1D] cursor-pointer group transition-colors">
                  <FileText className="h-4 w-4 text-gray-400 group-hover:text-[#482D1D]" /> <span>Shipping Policy Matrix</span>
                </div>
                <div className="flex items-center gap-2 text-[#7B4F2E] hover:text-[#482D1D] cursor-pointer group transition-colors">
                  <RefreshCw className="h-4 w-4 text-gray-400 group-hover:text-[#482D1D]" /> <span>Refund & Returns Criteria</span>
                </div>
                <div className="flex items-center gap-2 text-[#7B4F2E] hover:text-[#482D1D] cursor-pointer group transition-colors">
                  <ShieldCheck className="h-4 w-4 text-gray-400 group-hover:text-[#482D1D]" /> <span>SSL Data Security & Privacy Statement</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}