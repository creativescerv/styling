import { Link } from "react-router";
import { Star, ArrowRight } from "lucide-react";

// ─── STATIC IMAGE ASSET IMPORTS (.JPG) ───────────────────────────────────────

// Laptop Tote Bag Variants
import LP_Hero_Burgundy from "../../images/LP_Hero_Burgundy.jpg";
import LP_Hero_Brown from "../../images/LP_Hero_Brown.jpg";
import LP_Hero_DB from "../../images/LP_Hero_DB.jpg";
import LP_Hero_Black from "../../images/LP_Hero_Black.jpg";

// Large Crossbody Bag Variants
import BB_Hero_Brown from "../../images/BB_Hero_Brown.jpg";
import BB_Hero_DB from "../../images/BB_Hero_DB.jpg";
import BB_Hero_Black from "../../images/BB_Hero_Black.jpg";
import BB_Hero_SB from "../../images/BB_Hero_SB.jpg";
import BB_Hero_SDB from "../../images/BB_Hero_SDB.jpg";

// Small Crossbody Bag Variants
import SB_Hero_Black from "../../images/SB_Hero_Black.jpg";
import SB_Hero_Brown from "../../images/SB_Hero_Brown.jpg";
import SB_Hero_Ivory from "../../images/SB_Hero_Ivory.jpg";
import SB_Hero_SB from "../../images/SB_Hero_SB.jpg";
import SB_Hero_SDB from "../../images/SB_Hero_SDB.jpg";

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

// Combined Master data blueprint hosting bags and accessories catalogs together
const MASTER_PRODUCTS_DATA = [
  {
    title: "Laptop Bags",
    subtitle: "Sophisticated dynamic carry layouts engineered for tech ecosystem payloads.",
    seriesLabel: "Premium Cruelty-Free Series",
    items: [
      { slug: "laptop-tote-bag", name: "Laptop Tote Bag - Burgundy", price: "$72.90", tag: "Tote Bag For Travel", image: LP_Hero_Burgundy },
      { slug: "laptop-tote-bag", name: "Laptop Tote Bag - Brown", price: "$72.90", tag: "Tote Bag For Travel", image: LP_Hero_Brown },
      { slug: "laptop-tote-bag", name: "Laptop Tote Bag - Dark Brown", price: "$72.90", tag: "Tote Bag For Travel", image: LP_Hero_DB },
      { slug: "laptop-tote-bag", name: "Laptop Tote Bag - Black", price: "$72.90", tag: "Tote Bag For Travel", image: LP_Hero_Black },
    ]
  },
  {
    title: "Large Crossbody Bags",
    subtitle: "Oversized urban workflows meeting maximal internal volumetric space setups.",
    seriesLabel: "Premium Cruelty-Free Series",
    items: [
      { slug: "large-crossbody-bag", name: "Large Crossbody Bag - Brown", price: "$64.90", tag: "Large Crossbody Bag For Travel", image: BB_Hero_Brown },
      { slug: "large-crossbody-bag", name: "Large Crossbody Bag - Dark Brown", price: "$64.90", tag: "Large Crossbody Bag For Travel", image: BB_Hero_DB },
      { slug: "large-crossbody-bag", name: "Large Crossbody Bag - Black", price: "$64.90", tag: "Large Crossbody Bag For Travel", image: BB_Hero_Black },
      { slug: "large-crossbody-bag", name: "Large Crossbody Bag - Brown Suede", price: "$64.90", tag: "Large Crossbody Bag For Travel", image: BB_Hero_SB },
      { slug: "large-crossbody-bag", name: "Large Crossbody Bag - Dark Brown Suede", price: "$64.90", tag: "Large Crossbody Bag For Travel", image: BB_Hero_SDB },
    ]
  },
  {
    title: "Small Crossbody Bags",
    subtitle: "Compact hybrid utility structures protecting standard daily essentials.",
    seriesLabel: "Premium Cruelty-Free Series",
    items: [
      { slug: "anti-theft-crossbody-bag", name: "Small Crossbody Bag - Black", price: "$58.00", tag: "Anti-Theft Compact", image: SB_Hero_Black },
      { slug: "anti-theft-crossbody-bag", name: "Small Crossbody Bag - Brown", price: "$58.00", tag: "Anti-Theft Compact", image: SB_Hero_Brown },
      { slug: "anti-theft-crossbody-bag", name: "Small Crossbody Bag - Ivory", price: "$58.00", tag: "Anti-Theft Compact", image: SB_Hero_Ivory },
      { slug: "anti-theft-crossbody-bag", name: "Small Crossbody Bag - Brown Suede", price: "$58.00", tag: "Anti-Theft Compact", image: SB_Hero_SB },
      { slug: "anti-theft-crossbody-bag", name: "Small Crossbody Bag - Dark Brown Suede", price: "$58.00", tag: "Anti-Theft Compact", image: SB_Hero_SDB },
    ]
  },
  {
    title: "New Suede Collection Bags",
    subtitle: "Ultra-soft limited edition textures crafted using water-resistant luxury vegan suede.",
    seriesLabel: "Premium Cruelty-Free Series",
    items: [
      { slug: "anti-theft-crossbody-bag", name: "Small Crossbody Bag - Brown Suede", price: "$58.00", tag: "Limited Suede", image: SB_Hero_SB },
      { slug: "anti-theft-crossbody-bag", name: "Small Crossbody Bag - Dark Brown Suede", price: "$58.00", tag: "Limited Suede", image: SB_Hero_SDB },
      { slug: "large-crossbody-bag", name: "Large Crossbody Bag - Brown Suede", price: "$85.00", tag: "Limited Suede", image: BB_Hero_SB },
      { slug: "large-crossbody-bag", name: "Large Crossbody Bag - Dark Brown Suede", price: "$85.00", tag: "Limited Suede", image: BB_Hero_SDB },
    ]
  },
  {
    title: "Sedena Bag Straps",
    subtitle: "Modular utility arrays tailored to transform styling setups instantly in seconds.",
    seriesLabel: "Signature Accents",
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
    seriesLabel: "Signature Accents",
    items: [
      { slug: "charms", name: "Signature Charm - Hearts", price: "$19.00", tag: "Hardware Charm", image: Charm_Hero_H },
      { slug: "charms", name: "Signature Charm - Bear", price: "$19.00", tag: "Hardware Charm", image: Charm_Hero_B },
    ]
  }
];

export function ShopAllPage() {
  return (
    <main className="bg-[#FFFFFF] min-h-screen pt-32 sm:pt-36 md:pt-60 pb-24 text-[#482D1D]" style={fontStyle}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Editorial Top Header Panel */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
          <p className="text-[10px] tracking-[0.35em] text-[#7B4F2E] uppercase font-medium">
            SEDENA PRODUCTS
          </p>
          <h1 className="text-4xl sm:text-5xl font-light tracking-wide capitalize text-gray-900">
            The Complete Sedena Collection
          </h1>
          <div className="h-px w-12 bg-[#482D1D]/30 mx-auto my-1" />
          <p className="text-xs text-[#7B4F2E]/80 leading-relaxed font-light">
            TEXT TO BE WRITTEN
          </p>
        </div>

        {/* Dynamic Mapping Over All Request Database Profiles */}
        <div className="space-y-24">
          {MASTER_PRODUCTS_DATA.map((section, sectionIdx) => (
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

              {/* Product Grid Matrix Display */}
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
                          View Details <ArrowRight className="h-3 w-3" />
                        </span>
                      </Link>
                    </div>

                    {/* Metadata Detail Row Descriptor */}
                    <div className="flex flex-col gap-1 px-1">
                      <div className="flex items-center justify-between text-[11px] text-[#7B4F2E]">
                        <span className="font-light tracking-wide">{section.seriesLabel}</span>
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