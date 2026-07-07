import { useState, useEffect } from "react";
import { X } from "lucide-react";
import logoImg from "../../images/logo.png";

// 🌟 Local image asset imported safely from your target folder source
import popupImage from "../../images/pupupimage.png.jpg";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

export function WelcomePopup() {
  const [visible, setVisible] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // Show after 1.5s, only if not already dismissed this session
    if (sessionStorage.getItem("sedena_popup_dismissed")) return;
    const t = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);

  function dismiss() {
    setVisible(false);
    sessionStorage.setItem("sedena_popup_dismissed", "1");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      dismiss();
    }, 2200);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={dismiss}
      />

      {/* Modal Container */}
      <div
        className="relative w-full max-w-2xl bg-[#FFFFFF] shadow-2xl flex overflow-hidden animate-in fade-in zoom-in-95 duration-300 rounded-2xl"
        style={{ maxHeight: "90vh" }}
      >
        {/* Close */}
        <button
          onClick={dismiss}
          className="absolute top-3 right-3 z-10 text-[#482D1D]/50 hover:text-[#482D1D] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Side — Render photo context */}
        <div 
          className="hidden sm:flex w-[45%] flex-shrink-0 bg-cover bg-center flex-col items-center justify-end overflow-hidden relative min-h-[450px]"
          style={{ backgroundImage: `url(${popupImage})` }}
        >
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, #FFFFFF 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
        </div>

        {/* Right Side — Form Stage Content */}
        <div className="flex-1 flex flex-col justify-center px-7 py-8 sm:px-10 overflow-y-auto text-center items-center">

          <img src={logoImg} alt="SEDENA" className="h-16 w-auto object-contain mb-6 opacity-80" />

          {sent ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <p className="text-2xl text-gray-900 leading-snug uppercase tracking-wide" style={fontStyle}>
                THANK YOU 🤎
              </p>
              <p className="text-xs text-gray-500 leading-relaxed" style={fontStyle}>
                Your 15% discount voucher code has been successfully generated and is on its way to your inbox!
              </p>
            </div>
          ) : (
            <>
              {/* Copied textual parameters matching your reference layout precisely */}
              <h2 className="text-3xl sm:text-1xl font-extrabold text-brown-900 mb-4 leading-none tracking-tight uppercase" style={fontStyle}>
                ENJOY 15% OFF
              </h2>
              
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed mb-6 font-medium max-w-sm" style={fontStyle}>
                On your first order. Plus first dibs on new arrivals, limited launches, can't-miss sales, and all things pretty.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 w-full max-w-sm">
                <input
                  required
                  type="email"
                  placeholder="Enter your email address"
                  className="border border-gray-300 bg-white px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#482D1D] transition-colors placeholder:text-gray-600 w-full rounded-none text-center"
                  style={fontStyle}
                />

                {/* 🌟 FIXED: Mudado de bg-[#F3B3C4] para bg-[#482D1D] */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center bg-[#482D1D] text-[#FFFFFF] py-3.5 text-xs tracking-widest font-bold uppercase hover:bg-[#3a2416] transition-colors rounded-none cursor-pointer shadow-sm"
                  style={fontStyle}
                >
                  UNLOCK MY 15%
                </button>
              </form>
            </>
          )}

          <button
            onClick={dismiss}
            className="mt-5 text-[9px] tracking-widest text-gray-800 uppercase hover:text-gray-600 transition-colors cursor-pointer underline decoration-dotted"
            style={fontStyle}
          >
            No thanks, I'll pay full price
          </button>
        </div>
      </div>
    </div>
  );
}