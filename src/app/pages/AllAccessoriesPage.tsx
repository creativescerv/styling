import { Link } from "react-router";
import { Star, ArrowRight } from "lucide-react";

// ─── STATIC IMAGE ASSET IMPORTS (.JPG) ───────────────────────────────────────

// Straps Variant Images
import STRAP_Hero_Black_Eyelet from "../../images/STRAP_Hero_Black_Eyelet.jpg";
import STRAP_Hero_Leopard from "../../images/STRAP_Hero_Leopard.jpg";
import STRAP_Hero_Snake from "../../images/STRAP_Hero_Snake.jpg";
import STRAP_Hero_Tiger from "../../images/STRAP_Hero_Tiger.jpg";
import STRAP_Hero_Zebra from "../../images/STRAP_Hero_Zebra.jpg";

// Charms Variant Images
import Charm_Hero_H from "../../images/Charm_Hero_H.jpg";
import Charm_Hero_B from "../../images/Charm_Hero_B.jpg";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

// Structured data mapping out accessories variants side by side
const ACCESSORIES_SECTIONS_DATA = [
  {
    title: "Sedena Bag Straps",
    subtitle: "Modular utility arrays tailored to transform styling setups instantly in seconds.",
    items: [
      { slug: "straps", name: "Modular Strap - Zebra", price: "$29.00", tag: "Strap Accent", image: STRAP_Hero_Zebra },
      { slug: "straps", name: "Modular Strap - Snake", price: "$29.00", tag: "Strap Accent", image: STRAP_Hero_Snake },
      { slug: "straps", name: "Modular Strap - Leopard", price: "$29.00", tag: "Strap Accent", image: STRAP_Hero_Leopard },
      { slug: "straps", name: "Modular Strap - Tiger", price: "$29.00", tag: "Strap Accent", image: STRAP_Hero_Tiger },
      { slug: "straps", name: "Modular Strap - Black Eyelet", price: "$29.00", tag: "Strap Accent", image: STRAP_Hero_Black_Eyelet },
    ]
  },
  {
    title: "Signature Bag Charms",
    subtitle: "Premium luxury hardware add-ons designed to scale custom carry accents.",
    items: [
      { slug: "charms", name: "Signature Charm - Hearts", price: "$19.00", tag: "Hardware Charm", image: Charm_Hero_H },
      { slug: "charms", name: "Signature Charm - Bear", price: "$19.00", tag: "Hardware Charm", image: Charm_Hero_B },
    ]
  }
];

export function AllAccessoriesPage() {
  return (
    <main className="bg-[#FFFFFF] min-h-screen pt-32 sm:pt-36 md:pt-60 pb-24 text-[#482D1D]" style={fontStyle}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Editorial Top Header Panel */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
          <p className="text-[10px] tracking-[0.35em] text-[#7B4F2E] uppercase font-medium">
            SEDENA ACCENTS
          </p>
          <h1 className="text-4xl sm:text-5xl font-light tracking-wide capitalize text-gray-900">
            The Accessories Ecosystem
          </h1>
          <div className="h-px w-12 bg-[#482D1D]/30 mx-auto my-1" />
          <p className="text-xs text-[#7B4F2E]/80 leading-relaxed font-light">
            Personalize your daily routine with our premium hardware and straps tier. Swivel style motifs seamlessly with interchangeable modular elements engineered for clean functionality.
          </p>
        </div>

        {/* Dynamic Mapping Over the 2 Accessory Sections */}
        <div className="space-y-24">
          {ACCESSORIES_SECTIONS_DATA.map((section, sectionIdx) => (
            <section key={sectionIdx} className="space-y-8 scroll-mt-32">
              
              {/* Section Subheaders Label */}
              <div className="border-b border-[#482D1D]/10 pb-4">
                <h2 className="text-xl sm:text-2xl font-light tracking-wide text-gray-900 uppercase">
                  {section.title}
                </h2>
                <p className="text-xs text-[#7B4F2E] font-light mt-1">
                  {section.subtitle}
                </p>
              </div>

              {/* Product Grid Layout displaying items side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {section.items.map((item, idx) => (
                  <div key={idx} className="group relative flex flex-col gap-4">
                    
                    {/* Visual Media Canvas Stage */}
                    <div className="w-full aspect-[3/4] bg-white rounded-2xl overflow-hidden relative border border-[#482D1D]/5 shadow-sm">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                      />
                      
                      {/* Floating Category Tag Badge */}
                      <div className="absolute top-4 left-4 bg-[#482D1D] text-[#FFF3EB] text-[8px] tracking-[0.25em] uppercase px-2.5 py-1 rounded-sm">
                        {item.tag}
                      </div>

                      {/* Interactive Deep Link Hover Stage */}
                      <Link 
                        to={`/products/${item.slug}`}
                        className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6"
                      >
                        <span className="bg-white/95 text-[#482D1D] text-[10px] tracking-widest uppercase font-medium px-6 py-2.5 rounded-full shadow-lg flex items-center gap-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          Configure Item <ArrowRight className="h-3 w-3" />
                        </span>
                      </Link>
                    </div>

                    {/* Metadata Detail Row Descriptor */}
                    <div className="flex flex-col gap-1 px-1">
                      <div className="flex items-center justify-between text-[11px] text-[#7B4F2E]">
                        <span className="font-light tracking-wide">Signature Accents</span>
                      </div>

                      <Link 
                        to={`/products/${item.slug}`}
                        className="text-sm font-medium tracking-wide text-gray-900 hover:text-[#482D1D] transition-colors uppercase mt-0.5 truncate"
                      >
                        {item.name}
                      </Link>

                      <div className="flex items-center justify-between pt-1 mt-0.5 border-t border-[#482D1D]/5">
                        <span className="text-sm font-semibold text-[#482D1D]">{item.price}</span>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-2.5 w-2.5 fill-[#482D1D] text-[#482D1D]" />
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </section>
          ))}
        </div>

      </div>
    </main>
  );
}