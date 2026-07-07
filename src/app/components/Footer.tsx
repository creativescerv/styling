import { useState } from "react";
import { Instagram, Facebook, Youtube, Send } from "lucide-react";
import { Link } from "react-router";
import logoImg from "../../images/logo5.png";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

// Payment method SVG badges (inline minimal versions)
function PaymentBadge({ label }: { label: string }) {
  return (
    <div className="h-6 px-2.5 bg-[#FFEDE2]/10 border border-[#FFEDE2]/15 flex items-center justify-center rounded-sm">
      <span className="text-[8px] tracking-wider text-[#FFEDE2]/60 uppercase" style={fontStyle}>{label}</span>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  }

  return (
    <footer className="w-full bg-[#1a0e08] text-[#FFEDE2]/60">

      {/* ── Newsletter band ── */}
      <div className="w-full border-b border-[#FFEDE2]/10 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-sm text-[#FFEDE2] mb-1" style={fontStyle}>Sign Up & Save</p>
            <p className="text-xs text-[#FFEDE2]/50 max-w-xs" style={fontStyle}>
              Subscribe and always be the first to hear about new products and get invited to secret sales.
            </p>
          </div>
          {subscribed ? (
            <p className="text-xs text-[#FFE5D4] tracking-widest" style={fontStyle}>Thank you for subscribing! 🤎</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-0 w-full sm:w-auto sm:min-w-[320px]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-[#FFEDE2]/5 border border-[#FFEDE2]/15 px-4 py-2.5 text-xs text-[#FFEDE2] outline-none focus:border-[#FFEDE2]/40 transition-colors placeholder:text-[#FFEDE2]/30"
                style={fontStyle}
              />
              <button
                type="submit"
                className="bg-[#482D1D] text-[#FFEDE2] px-4 py-2.5 hover:bg-[#3a2416] transition-colors flex items-center gap-1.5 text-[10px] tracking-widest uppercase flex-shrink-0"
                style={fontStyle}
              >
                <Send className="h-3 w-3" />
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ── Main columns ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-10">

         {/* Brand — spans 2 cols on md */}
{/* 🌟 AJUSTADO: Adicionado items-center e text-center para centralizar todo o conteúdo do bloco */}
<div className="col-span-2 md:col-span-2 flex flex-col items-center text-center gap-5">
  {/* 🌟 AJUSTADO: Adicionado mx-auto na imagem para centralizar o bloco da logo */}
  <img src={logoImg} alt="SEDENA" className="h-20 w-auto object-contain brightness-200 opacity-80 mx-auto" />
  
  <p className="text-xs leading-relaxed max-w-xs" style={fontStyle}>
    Bags crafted for the modern woman — elegant, functional, and made to last.
  </p>
  
  {/* 🌟 AJUSTADO: Garantido que o container de ícones sociais também se alinhe ao centro */}
  <div className="flex justify-center gap-4 mt-1">
    <a href="https://www.instagram.com/sedena_co/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#FFEDE2] transition-colors"><Instagram className="h-4 w-4" /></a>
    <a href="https://www.facebook.com/profile.php?id=61576246091113" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-[#FFEDE2] transition-colors"><Facebook className="h-4 w-4" /></a>
    <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:text-[#FFEDE2] transition-colors text-[11px] font-bold" style={fontStyle}>TK</a>
  </div>
</div>

          {/* Shop */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] tracking-[0.25em] text-[#FFEDE2] uppercase" style={fontStyle}>Shop</h4>
            {[
              { label: "New Arrivals", slug: "small-crossbody-bag" },
              { label: "Best Sellers", slug: "small-crossbody-bag" },
              { label: "Crossbody Bags", slug: "small-crossbody-bag" },
              { label: "Laptop Totes", slug: "laptop-tote-bag" },
              { label: "Straps", slug: "straps" },
              { label: "Charms", slug: "charms" },
            ].map(({ label, slug }) => (
              <Link key={label} to={`/products/${slug}`} className="text-xs hover:text-[#FFEDE2] transition-colors leading-snug" style={fontStyle}>{label}</Link>
            ))}
          </div>

          {/* About */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] tracking-[0.25em] text-[#FFEDE2] uppercase" style={fontStyle}>About</h4>
            {["Our Story", "Contact Us", "Influencers", "Amazon Store"].map((item) => (
              <a key={item} href="#" className="text-xs hover:text-[#FFEDE2] transition-colors leading-snug" style={fontStyle}>{item}</a>
            ))}
          </div>

          {/* Policies */}
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] tracking-[0.25em] text-[#FFEDE2] uppercase" style={fontStyle}>Policies</h4>
            {["Shipping Policy", "Returns", "Privacy Policy", "Terms of Use", "FAQs"].map((item) => (
              <a key={item} href="#" className="text-xs hover:text-[#FFEDE2] transition-colors leading-snug" style={fontStyle}>{item}</a>
            ))}
          </div>

        </div>
      </div>

      {/* ── Bottom bar: copyright + payment methods ── */}
      <div className="border-t border-[#FFEDE2]/10 px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-widest order-2 sm:order-1" style={fontStyle}>
            © 2026 SEDENA. All rights reserved.
          </p>

          {/* Payment badges */}
          <div className="flex flex-wrap items-center gap-2 order-1 sm:order-2">
            {["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay", "Google Pay", "Shop Pay"].map((p) => (
              <PaymentBadge key={p} label={p} />
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
