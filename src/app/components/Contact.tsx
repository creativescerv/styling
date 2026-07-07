import { useState } from "react";
import { Send } from "lucide-react";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="w-full bg-background py-16 md:py-24 px-4 sm:px-6 lg:px-8" id="contact">
      <div className="max-w-lg mx-auto text-center">

        <p className="text-[10px] tracking-[0.3em] text-[#482D1D] uppercase mb-4" style={fontStyle}>
          Contact
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl text-gray-900 mb-4" style={fontStyle}>
          We'd love to hear from you.
        </h2>
        <p className="text-sm text-gray-500 mb-10 md:mb-12 leading-relaxed" style={fontStyle}>
          Have a question about an order or product?<br className="hidden sm:block" />
          Drop us a message and we'll reply within 24 hours.
        </p>

        {sent ? (
          <div className="border border-[#482D1D]/30 py-10 px-8 text-sm text-[#482D1D] tracking-widest uppercase" style={fontStyle}>
            Message sent — thank you!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] tracking-widest text-gray-500 uppercase" style={fontStyle}>Name</label>
                <input
                  required type="text" placeholder="Your name"
                  className="border border-[#482D1D]/20 bg-transparent px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#482D1D]/60 transition-colors placeholder:text-gray-300 w-full"
                  style={fontStyle}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] tracking-widest text-gray-500 uppercase" style={fontStyle}>Email</label>
                <input
                  required type="email" placeholder="your@email.com"
                  className="border border-[#482D1D]/20 bg-transparent px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#482D1D]/60 transition-colors placeholder:text-gray-300 w-full"
                  style={fontStyle}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] tracking-widest text-gray-500 uppercase" style={fontStyle}>Subject</label>
              <input
                type="text" placeholder="Order inquiry, returns, general..."
                className="border border-[#482D1D]/20 bg-transparent px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#482D1D]/60 transition-colors placeholder:text-gray-300 w-full"
                style={fontStyle}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] tracking-widest text-gray-500 uppercase" style={fontStyle}>Message</label>
              <textarea
                required rows={5} placeholder="Tell us how we can help..."
                className="border border-[#482D1D]/20 bg-transparent px-4 py-3 text-xs text-gray-800 outline-none focus:border-[#482D1D]/60 transition-colors resize-none placeholder:text-gray-300 w-full"
                style={fontStyle}
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full sm:w-auto sm:self-start flex items-center justify-center gap-3 bg-[#482D1D] text-[#FFEDE2] px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase hover:bg-[#5a3118] transition-colors"
              style={fontStyle}
            >
              Send Message <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

      </div>
    </section>
  );
}
