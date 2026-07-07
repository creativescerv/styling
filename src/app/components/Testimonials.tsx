import { Star } from "lucide-react";
import bkstraps from "../../images/bkstraps.jpg"; // 🌟 ADDED: Background image asset import

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

const testimonials = [
  {
    name: "Amanda L.",
    location: "New York, NY",
    content: "I get compliments every single time I carry my SEDENA crossbody. The quality is unreal for the price — it looks like a luxury bag.",
    rating: 5,
  },
  {
    name: "Priya M.",
    location: "Austin, TX",
    content: "My laptop tote fits everything and still looks polished. I've been using it daily for 6 months and it still looks brand new.",
    rating: 5,
  },
  {
    name: "Camila R.",
    location: "Miami, FL",
    content: "The bag arrived beautifully packaged and exceeded every expectation. Already ordered a second one as a gift for my sister.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    /* 🌟 FIXED: Attached image backdrop with dark blending layers for a high-end luxury lookbook feel */
    <section 
      className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-8 relative bg-cover bg-center bg-no-repeat" 
      id="testimonials"
      style={{ backgroundImage: `url(${bkstraps})` }}
    >
      {/* Dark overlay factor to pop text legibility */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      <div className="max-w-6xl mx-auto relative z-10">

        <p className="text-center text-[10px] tracking-[0.3em] text-[#FFEDE2]/80 uppercase mb-4" style={fontStyle}>
          Reviews
        </p>
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl text-white mb-12 md:mb-20 tracking-wide font-light" style={fontStyle}>
          Loved by real women.
        </h2>

        {/* Mobile: horizontal scroll — Desktop: 3-col grid */}
        <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none -mx-4 px-4 md:mx-0 md:px-0">
          {testimonials.map(({ name, location, content, rating }) => (
            /* 🌟 FIXED: Converted cards into sleek frosted glass blocks to fit premium branding */
            <div
              key={name}
              className="flex flex-col gap-5 border border-white/10 p-6 md:p-8 flex-none w-[80vw] sm:w-[60vw] md:w-auto snap-start bg-black/30 backdrop-blur-md rounded-2xl shadow-xl text-white"
            >
              <div className="flex gap-1">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 md:h-3.5 md:w-3.5 fill-[#FFEDE2] text-[#FFEDE2]" />
                ))}
              </div>
              <p className="text-xs md:text-sm text-[#FFEDE2]/90 leading-relaxed flex-1 font-light italic" style={fontStyle}>
                "{content}"
              </p>
              <div className="border-t border-white/10 pt-4 mt-1">
                <p className="text-[10px] text-white tracking-wider uppercase font-semibold" style={fontStyle}>{name}</p>
                <p className="text-[9px] text-[#FFEDE2]/60 tracking-widest mt-0.5" style={fontStyle}>{location}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="md:hidden text-center text-[10px] tracking-widest text-[#FFEDE2]/40 mt-6" style={fontStyle}>
          swipe to read more →
        </p>

      </div>
    </section>
  );
}