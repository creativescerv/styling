import { useState } from "react";
import { Link } from "react-router";
import { ShoppingBag, Star, ArrowRight } from "lucide-react";

// Import core image fallbacks or structural dependencies to keep compilation perfect
import BB_Hero_SB from "../../images/BB_Hero_SB.jpg";
import BB_Hero_SDB from "../../images/BB_Hero_SDB.jpg";
import SB_Hero_SB from "../../images/SB_Hero_SB.jpg";
import SB_Hero_SDB from "../../images/SB_Hero_SDB.jpg";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

// Hardcoded static references matching your verified Suede database subset rules
const SUEDE_CATALOG_DATA = [
  {
    id: "suede-1",
    parentSlug: "anti-theft-crossbody-bag",
    name: "Small Crossbody Bag",
    variantName: "Brown Suede",
    price: "$58.00",
    image: SB_Hero_SB,
    hex: "#A66D44",
  },
  {
    id: "suede-2",
    parentSlug: "anti-theft-crossbody-bag",
    name: "Small Crossbody Bag",
    variantName: "Dark Brown Suede",
    price: "$58.00",
    image: SB_Hero_SDB,
    hex: "#4A2F1B",
  },
  {
    id: "suede-3",
    parentSlug: "large-crossbody-bag",
    name: "Large Crossbody Bag",
    variantName: "Brown Suede",
    price: "$85.00",
    image: BB_Hero_SB,
    hex: "#B07D54",
  },
  {
    id: "suede-4",
    parentSlug: "large-crossbody-bag",
    name: "Large Crossbody Bag",
    variantName: "Dark Brown Suede",
    price: "$85.00",
    image: BB_Hero_SDB,
    hex: "#4F3321",
  },
];

export function WovenSuedeCollection() {
  return (
    <main className="bg-[#FFFFFF] min-h-screen pt-32 sm:pt-36 md:pt-60 pb-24 text-[#482D1D]" style={fontStyle}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Collection Header Banner Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <p className="text-[10px] tracking-[0.35em] text-[#7B4F2E] uppercase font-medium">
            Woven Luxury Edition
          </p>
          <h1 className="text-4xl sm:text-5xl font-light tracking-wide capitalize text-gray-900">
            Woven Suede Collection
          </h1>
          <div className="h-px w-12 bg-[#482D1D]/30 mx-auto my-2" />
          <p className="text-xs sm:text-sm text-[#7B4F2E]/80 leading-relaxed font-light">
            Indulge in ultra-soft premium texture. Crafted using water-resistant luxury vegan suede, engineered for seamless versatility from sunrise routines to evening events.
          </p>
        </div>

        {/* Dynamic Catalog Product Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {SUEDE_CATALOG_DATA.map((product) => (
            <div key={product.id} className="group relative flex flex-col gap-4">
              
              {/* Product Frame Interactive Aspect Window */}
              <div className="w-full aspect-[3/4] bg-white rounded-2xl overflow-hidden relative border border-[#482D1D]/5 shadow-sm">
                <img 
                  src={product.image} 
                  alt={`${product.name} - ${product.variantName}`} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Floating Micro Labels */}
                <div className="absolute top-4 left-4 bg-[#482D1D] text-[#FFF3EB] text-[8px] tracking-[0.25em] uppercase px-2.5 py-1 rounded-sm">
                  Suede Line
                </div>

                {/* Quick View Navigation Overlay Shimmer */}
                <Link 
                  to={`/products/${product.parentSlug}`}
                  className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6"
                >
                  <span className="bg-white/95 text-[#482D1D] text-[10px] tracking-widest uppercase font-medium px-6 py-2.5 rounded-full shadow-lg flex items-center gap-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    Discover Piece <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>

              {/* Meta Metrics Descriptive Info Area */}
              <div className="flex flex-col gap-1 px-1">
                <div className="flex items-center justify-between text-[11px] text-[#7B4F2E]">
                  <span className="font-light tracking-wide">{product.variantName} Edition</span>
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full border border-black/10" style={{ backgroundColor: product.hex }} />
                  </div>
                </div>

                <Link 
                  to={`/products/${product.parentSlug}`}
                  className="text-sm font-medium tracking-wide text-gray-900 hover:text-[#482D1D] transition-colors uppercase mt-0.5"
                >
                  {product.name}
                </Link>

                <div className="flex items-center justify-between pt-1 mt-0.5 border-t border-[#482D1D]/5">
                  <span className="text-sm font-semibold text-[#482D1D]">{product.price}</span>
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

        {/* Brand Value Trust Footer Strip */}
        <div className="mt-24 p-8 bg-white/40 border border-[#482D1D]/10 rounded-2xl text-center max-w-4xl mx-auto space-y-2">
          <p className="text-xs font-semibold tracking-wider uppercase text-gray-900">
            Cruelty-Free Texture Excellence
          </p>
          <p className="text-[11px] text-[#7B4F2E] font-light max-w-xl mx-auto leading-relaxed">
            Every variant curated across our collection line utilizes premium 100% vegan suede compounds backed by SEDENA's guaranteed 1-Year structural limited warranty structure.
          </p>
        </div>

      </div>
    </main>
  );
}