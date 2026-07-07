import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { Star, Percent, ShieldCheck } from "lucide-react";

// ─── ASSET IMPORTS (.JPG) ───────────────────────────────────────────────────

// Laptop Tote Bag Variants
import LP_Hero_Burgundy from "../../images/LP_Hero_Burgundy.jpg";
import LP_Hero_Brown from "../../images/LP_Hero_Brown.jpg";
import LP_Hero_DB from "../../images/LP_Hero_DB.jpg";
import LP_Hero_Black from "../../images/LP_Hero_Black.jpg";

// Laptop Tote Bag Marketing Sections Images
import Laptop_Laptop from "../../images/Laptop_Laptop.jpg";
import RFID_Laptop from "../../images/RFID_Laptop.jpg";
import Inside_Laptop from "../../images/Inside_Laptop.jpg";
import Anti_theft_laptop from "../../images/Anti_theft_Laptop.jpg";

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

// Straps Variants
import STRAP_Hero_Black_Eyelet from "../../images/STRAP_Hero_Black_Eyelet.jpg";
import STRAP_Hero_Leopard from "../../images/STRAP_Hero_Leopard.jpg";
import STRAP_Hero_Snake from "../../images/STRAP_Hero_Snake.jpg";
import STRAP_Hero_Tiger from "../../images/STRAP_Hero_Tiger.jpg";
import STRAP_Hero_Zebra from "../../images/STRAP_Hero_Zebra.jpg";

// Charms Variants
import Charm_Hero_H from "../../images/Charm_Hero_H.jpg";
import Charm_Hero_B from "../../images/Charm_Hero_B.jpg";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

interface ColorVariant {
  name: string;
  hex: string;
  image?: string;
}

interface MarketingFeature {
  tag: string;
  title: string;
  description: string;
  sectionImage?: string;
}

interface LocalProduct {
  slug: string;
  name: string;
  price: string;
  collection: string;
  variants: ColorVariant[];
  relatedSlugs: string[];
  features: MarketingFeature[];
}

const LOCAL_PRODUCTS_DATABASE: Record<string, LocalProduct> = {
  "laptop-tote-bag": {
    slug: "laptop-tote-bag",
    name: "Laptop Tote Bag",
    price: "$72.90",
    collection: "SEDENA SIGNATURE TOTE BAG",
    variants: [
      { name: "Burgundy", hex: "#5C061C", image: LP_Hero_Burgundy },
      { name: "Brown", hex: "#8B5A2B", image: LP_Hero_Brown },
      { name: "Dark Brown", hex: "#3D2314", image: LP_Hero_DB },
      { name: "Black", hex: "#1A1A1A", image: LP_Hero_Black },
    ],
    relatedSlugs: ["anti-theft-crossbody-bag", "straps"],
    features: [
      { tag: "01 / Storage", title: "Dedicated 16\" Laptop Sleeve", description: "Engineered with high-density impact padding to isolate and cushion your workspace hardware payload from standard shocks.", sectionImage: Laptop_Laptop },
      { tag: "02 / Security", title: "RFID Data Protection", description: "Embedded shielding matrices lined completely behind card chambers block unauthorized contactless scans instantly.", sectionImage: RFID_Laptop },
      { tag: "03 / Utility", title: "Segmented Interior Architecture", description: "Structured interior zones keeping daily chargers, powerbanks, documents, and dynamic payloads completely organized.", sectionImage: Inside_Laptop },
      { tag: "04 / Ergonomics", title: "Anti-Pickpocket Protected Pullers", description: "Concealed security zippers paired with specialized lock-mesh panels engineered to mitigate standard urban pickpocket threats.", sectionImage: Anti_theft_laptop }
    ]
  },
  "large-crossbody-bag": {
    slug: "large-crossbody-bag",
    name: "Large Crossbody Bag",
    price: "$64.90",
    collection: "SEDENA ANTI-THEFT LARGE CROSSBODY BAG ESSENTIALS",
    variants: [
      { name: "Brown", hex: "#9E6F43", image: BB_Hero_Brown },
      { name: "Dark Brown", hex: "#422817", image: BB_Hero_DB },
      { name: "Black", hex: "#111111", image: BB_Hero_Black },
      { name: "Brown Suede", hex: "#B07D54", image: BB_Hero_SB },
      { name: "Dark Brown Suede", hex: "#4F3321", image: BB_Hero_SDB },
    ],
    relatedSlugs: ["anti-theft-crossbody-bag", "charms"],
    features: [
      { tag: "01 / Security", title: "Anti-Theft Hidden Framework", description: "Concealed security zippers paired with specialized lock-mesh panels engineered to mitigate standard urban pickpocket threats." },
      { tag: "02 / Space", title: "Maximal Volumetric Capacity", description: "Generous deep payload dimensions capable of anchoring tablets, water bottles, and larger workflow items seamlessly." },
      { tag: "03 / Texture", title: "Premium Suede Accents", description: "Suede collections utilize hand-brushed premium vegan fabrics designed to offer soft surface touch and elite visual feedback." },
      { tag: "04 / Flexibility", title: "Crossbody Adaptation Slings", description: "Adjustable hardware system shifting the load footprint efficiently across your shoulders to ease full-day travel routines." }
    ]
  },
  "anti-theft-crossbody-bag": {
    slug: "anti-theft-crossbody-bag",
    name: "Small Crossbody Bag",
    price: "$50.90",
    collection: "SEDENA ANTI-THEFT CROSSBODY BAG ESSENTIALS",
    variants: [
      { name: "Black", hex: "#1C1C1C", image: SB_Hero_Black },
      { name: "Brown", hex: "#8A5229", image: SB_Hero_Brown },
      { name: "Ivory", hex: "#FDFBF7", image: SB_Hero_Ivory },
      { name: "Brown Suede", hex: "#A66D44", image: SB_Hero_SB },
      { name: "Dark Brown Suede", hex: "#4A2F1B", image: SB_Hero_SDB },
    ],
    relatedSlugs: ["straps", "charms"],
    features: [
      { tag: "01 / Shielding", title: "RFID Blocking Protection", description: "With embedded RFID shielding layers protecting card slots and inner sleeves, travel across neighborhoods knowing digital data theft threats are safely kept locked out away." },
      { tag: "02 / Security", title: "Anti-Theft Security", description: "Hidden back panels, inside hardware compartments, and reinforced anti-cut framework configurations combine to produce an ultra-secure companion built seamlessly for modern urban workflow routines." },
      { tag: "03 / Efficiency", title: "Fits Daily Essentials", description: "Optimized sizing blueprint perfectly anchoring your smartphone, keys, essential makeup lines, and card wallets without unneeded bulk." },
      { tag: "04 / Modular", title: "Replaceable Strap System", description: "Switch styling motifs in seconds using our proprietary solid release clip adapters. Go from everyday utility crossbody setups straight over into formal evening carry alignments instantly." }
    ]
  },
  "straps": {
    slug: "straps",
    name: "Sedena Bag Straps",
    price: "$29.00",
    collection: "SEDENA ADJUSTABLE STRAPS",
    variants: [
      { name: "Zebra", hex: "#EBEBEB", image: STRAP_Hero_Zebra },
      { name: "Snake", hex: "#A39E8D", image: STRAP_Hero_Snake },
      { name: "Leopard", hex: "#C29B69", image: STRAP_Hero_Leopard },
      { name: "Tiger", hex: "#D67F38", image: STRAP_Hero_Tiger },
      { name: "Black Eyelet", hex: "#222222", image: STRAP_Hero_Black_Eyelet },
    ],
    relatedSlugs: ["anti-theft-crossbody-bag", "large-crossbody-bag"],
    features: [
      { tag: "01 / Adaptation", title: "Universal Swivel Clips", description: "Equipped with solid premium snap adapters engineered to fit seamlessly onto any SEDENA base bag loops instantly." },
      { tag: "02 / Textures", title: "Bold Statement Prints", description: "Express your identity across distinct curated finishes including structured eyelets, zebra lines, and high-contrast leopard motifs." },
      { tag: "03 / Build", title: "Reinforced Cross-Stitch", description: "Heavy-duty poly-fill weave borders ensure your customized carry payload stays perfectly anchored without stretching." },
      { tag: "04 / Comfort", title: "Wide Load-Bearing Footprint", description: "The wider width configuration disperses center-point weight load seamlessly to eliminate any direct shoulder friction." }
    ]
  },
  "charms": {
    slug: "charms",
    name: "Signature Tote Bag Charms",
    price: "$19.00",
    collection: "SEDENA LUXURY TOTE BAG CHARMS",
    variants: [
      { name: "Hearts Charm", hex: "#D9A0A0", image: Charm_Hero_H },
      { name: "Bear Charm", hex: "#B89075", image: Charm_Hero_B }
    ],
    relatedSlugs: ["anti-theft-crossbody-bag", "large-crossbody-bag"],
    features: [
      { tag: "01 / Aesthetics", title: "Sculpted Metal Detailing", description: "Crafted out of custom heavy zinc alloys offering rich visual weight and luxurious solid feedback." },
      { tag: "02 / Finishing", title: "Anti-Tarnish Coating", description: "Polished with a deep luxury electro-plating layer protecting the surface luster from daily air humidity exposure." },
      { tag: "03 / Attachment", title: "Micro Clasp Adapter System", description: "Secure micro-gate mechanism ensuring clean latch connections on zipper loops, handles, or secondary metallic d-rings." },
      { tag: "04 / Identity", title: "Signature Hardware Accents", description: "The ultimate minimalist statement detail to inject personalized premium styling directly onto your favorite bag structure." }
    ]
  }
};

// ─── SUB-COMPONENTS ────────────────────────────────────────────────────────────

function Stars({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-3 w-3 ${i < rating ? "fill-[#482D1D] text-[#482D1D]" : "text-gray-300 fill-gray-300"}`} />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-[11px] text-[#7B4F2E] tracking-wider ml-1" style={fontStyle}>4.8 ({count} reviews)</span>
      )}
    </div>
  );
}

function Gallery({ activeImage, name }: { activeImage: string; name: string }) {
  const thumbs = [activeImage, activeImage, activeImage, activeImage, activeImage];
  const [selectedThumb, setSelectedThumb] = useState(0);

  return (
    <div className="flex gap-4 h-full relative">
      <div className="hidden sm:flex flex-col gap-2.5 w-14 flex-shrink-0 pt-2 pl-2">
        {thumbs.map((src, i) => (
          <button
            key={i}
            onClick={() => setSelectedThumb(i)}
            className={`w-12 h-12 bg-white transition-all overflow-hidden rounded-xl ${
              i === selectedThumb ? "border-2 border-[#482D1D]" : "border border-[#482D1D]/10 hover:border-gray-400"
            }`}
          >
            <img src={src} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <div className="relative flex-1 aspect-square bg-white flex items-center justify-center overflow-hidden rounded-2xl border border-[#482D1D]/5 w-full h-full shadow-sm">
        <img src={activeImage} alt={name} className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4 bg-[#482D1D] text-[#FFF3EB] text-[9px] tracking-[0.25em] uppercase px-3 py-1 rounded-sm" style={fontStyle}>
          Best Seller
        </div>
      </div>
    </div>
  );
}

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const currentSlug = slug ?? "anti-theft-crossbody-bag";
  const product = LOCAL_PRODUCTS_DATABASE[currentSlug];

  const [activeVariant, setActiveVariant] = useState<ColorVariant | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product && product.variants.length > 0) {
      setActiveVariant(product.variants[0]);
    }
  }, [currentSlug, product]);

  if (!product || !activeVariant) {
    return (
      /* 🌟 FIXED: Trocado bg-[#FEF4DF] por bg-white */
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 pt-60 bg-white">
        <p className="text-sm text-gray-500" style={fontStyle}>Loading standard product layout configuration...</p>
        <Link to="/" className="text-[10px] tracking-widest uppercase text-[#482D1D] border border-[#482D1D]/30 px-6 py-2 hover:bg-[#482D1D] hover:text-white transition-colors" style={fontStyle}>
          Back to Home
        </Link>
      </main>
    );
  }

  function handleAddToCart() {
    if (!activeVariant) return;
    addItem({
      slug: product.slug,
      name: product.name,
      color: activeVariant.name,
      price: parseFloat(product.price.replace("$", "")),
      image: activeVariant.image || SB_Hero_Black,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyItNow() {
    handleAddToCart();
    navigate("/checkout");
  }

  return (
    /* 🌟 FIXED: Trocado bg-[#FEF4DF] por bg-white */
    <main className="bg-white pt-32 sm:pt-36 md:pt-60 pb-0" style={fontStyle}>
      
      {/* ── SECTION 1: MASTER HERO PRODUCT ROW ── */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          <div className="lg:col-span-7 w-full">
            <Gallery activeImage={activeVariant.image || SB_Hero_Black} name={product.name} />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            <div>
              <p className="text-[10px] tracking-[0.2em] text-[#7B4F2E] uppercase mb-1">{product.collection}</p>
              <h1 className="text-4xl text-gray-900 tracking-wide font-normal mb-1">{product.name}</h1>
              <div className="mt-2 flex items-center gap-2">
                <Stars rating={5} count={142} />
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[#482D1D]/5 border border-[#482D1D]/10 rounded-xl p-3.5 text-xs text-[#482D1D]">
              <Percent className="h-4 w-4 flex-shrink-0" />
              <span>Use code <span className="font-bold">SEDENA10</span> at checkout to enjoy a 10% discount.</span>
            </div>

            {/* 🌟 FIXED: Atualizado os backgrounds dos blocos de features para branco neutro */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-[#7B4F2E]">
              <div className="bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">🔒 1-Year Warranty</div>
              <div className="bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">✈️ Free Shipping</div>
              <div className="bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">🍃 Cruelty-Free Leather</div>
              <div className="bg-white border border-gray-100 p-2.5 rounded-xl shadow-sm">🔄 30-Day Returns</div>
            </div>

            {/* 🌟 FIXED: Ajustado bloco do relatório de estilo de bg-white/60 para bg-gray-50/70 */}
            <div className="bg-gray-50/70 border border-[#482D1D]/5 px-5 py-4 rounded-xl">
              <p className="text-xs text-[#482D1D] leading-relaxed italic">
                "Finally a structural layout update that beautifully balances modern workspace routines while keeping my assets completely safe."
              </p>
              <p className="text-[9px] tracking-widest text-gray-400 uppercase mt-2.5">
                — TEAM SEDENA STYLE REPORT
              </p>
            </div>

            <div className="flex items-baseline gap-3 border-t border-[#482D1D]/10 pt-4">
              <span className="text-3xl font-semibold text-[#482D1D]">{product.price}</span>
              <span className="text-sm text-gray-400 line-through">
                ${(parseFloat(product.price.replace("$", "")) * 1.25).toFixed(2)}
              </span>
              <span className="text-[10px] bg-[#482D1D]/10 text-[#482D1D] px-2 py-0.5 rounded-md uppercase tracking-wide font-medium">Save 25%</span>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.15em] text-gray-400 uppercase mb-2">
                Color Option — <span className="text-gray-700 font-semibold">{activeVariant.name.toUpperCase()}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.name}
                    onClick={() => setActiveVariant(v)}
                    className={`w-7 h-7 rounded-full border transition-all relative flex items-center justify-center ${
                      activeVariant.name === v.name ? "ring-2 ring-offset-2 ring-[#482D1D] border-transparent" : "border-gray-300 hover:scale-105"
                    }`}
                    style={{ backgroundColor: v.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 text-[11px] tracking-[0.25em] uppercase transition-all font-medium rounded-xl cursor-pointer ${
                  added ? "bg-green-700 text-white" : "bg-[#482D1D] text-white hover:opacity-95"
                }`}
              >
                {added ? "Added To Bag!" : "Add to Bag"}
              </button>
              <button 
                onClick={handleBuyItNow}
                className="w-full py-4 text-[11px] tracking-[0.25em] uppercase border border-[#482D1D]/20 bg-white text-[#482D1D] font-medium rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Buy it Now
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 2: ASYMMETRIC ALTERNATING MARKETING STRIPS ── */}
      <section className="w-full flex flex-col border-t border-[#482D1D]/10">
        
        {/* Strip 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full items-center">
          <div className="aspect-[16/11] bg-white flex items-center justify-center overflow-hidden">
            {product.features[0]?.sectionImage ? (
              <img src={product.features[0].sectionImage} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-50 flex items-center justify-center text-[10px] tracking-widest text-[#7B4F2E]/60 uppercase">Media Canvas 01</div>
            )}
          </div>
          <div className="flex flex-col justify-center px-8 py-16 sm:px-12 lg:px-24 bg-white gap-3">
            <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase">{product.features[0]?.tag}</span>
            <h3 className="text-2xl text-gray-900 tracking-wide">{product.features[0]?.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              {product.features[0]?.description}
            </p>
          </div>
        </div>

        {/* Strip 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full items-center border-t border-gray-100">
          <div className="flex flex-col justify-center px-8 py-16 sm:px-12 lg:px-24 bg-white gap-3 order-2 md:order-1">
            <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase">{product.features[1]?.tag}</span>
            <h3 className="text-2xl text-gray-900 tracking-wide">{product.features[1]?.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              {product.features[1]?.description}
            </p>
          </div>
          <div className="aspect-[16/11] bg-white flex items-center justify-center overflow-hidden order-1 md:order-2">
            {product.features[1]?.sectionImage ? (
              <img src={product.features[1].sectionImage} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-50 flex items-center justify-center text-[10px] tracking-widest text-[#7B4F2E]/60 uppercase">Media Canvas 02</div>
            )}
          </div>
        </div>

        {/* Strip 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full items-center border-t border-gray-100">
          <div className="aspect-[16/11] bg-white flex items-center justify-center overflow-hidden">
            {product.features[2]?.sectionImage ? (
              <img src={product.features[2].sectionImage} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-50 flex items-center justify-center text-[10px] tracking-widest text-[#7B4F2E]/60 uppercase">Media Canvas 03</div>
            )}
          </div>
          <div className="flex flex-col justify-center px-8 py-16 sm:px-12 lg:px-24 bg-white gap-3">
            <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase">{product.features[2]?.tag}</span>
            <h3 className="text-2xl text-gray-900 tracking-wide">{product.features[2]?.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              {product.features[2]?.description}
            </p>
          </div>
        </div>

        {/* Strip 4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full items-center border-t border-gray-100">
          <div className="flex flex-col justify-center px-8 py-16 sm:px-12 lg:px-24 bg-white gap-3 order-2 md:order-1">
            <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase">{product.features[3]?.tag}</span>
            <h3 className="text-2xl text-gray-900 tracking-wide">{product.features[3]?.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              {product.features[3]?.description}
            </p>
          </div>
          <div className="aspect-[16/11] bg-white flex items-center justify-center overflow-hidden order-1 md:order-2 mb-0">
            {product.features[3]?.sectionImage ? (
              <img src={product.features[3].sectionImage} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-50 flex items-center justify-center text-[10px] tracking-widest text-[#7B4F2E]/60 uppercase">Media Canvas 04</div>
            )}
          </div>
        </div>

      </section>

      {/* ── SECTION 3: LOOKBOOK FRAME ── */}
      <section className="w-full bg-[#482D1D] py-16 px-4 sm:px-6 lg:px-8 text-center text-white">
        <p className="text-[10px] tracking-[0.3em] text-white/50 uppercase mb-2">Real Women, Real Utility</p>
        <h3 className="text-sm tracking-wider font-light uppercase mb-12">@SEDENALIFESTYLE · ON THE MOVE</h3>
        
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[3/4] bg-white/5 border border-white/10 rounded-xl overflow-hidden relative group">
              <div className="w-full h-full flex items-center justify-center text-[10px] text-white/20 tracking-widest uppercase font-light">
                Lookbook Frame {i}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 4: TESTIMONIAL REVIEWS GRID ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-lg tracking-widest uppercase text-gray-900 mb-12">What Our Customers Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { text: "Absolutely phenomenal for daily transit. The secure hidden zippers give real peace of mind, and the leather feels top tier.", author: "Sarah M." },
            { text: "Chic, clean structure. I get asked about it at every conference. Switching out the straps changes the look entirely.", author: "Jessica T." },
            { text: "The craftsmanship completely surprised me. Easily matches or exceeds bag lines that cost three times the price.", author: "Amanda L." }
          ].map((review, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm text-left flex flex-col justify-between min-h-[160px]">
              <div>
                <Stars rating={5} />
                <p className="text-xs text-gray-600 font-light leading-relaxed italic mt-4">"{review.text}"</p>
              </div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400 mt-5 font-medium">— {review.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 5: GRID VALUE TRUST LOGO STRIP ── */}
      <section className="w-full bg-white border-y border-gray-100 py-10 px-4 overflow-hidden">
        <p className="text-center text-[9px] tracking-[0.3em] uppercase text-gray-400 mb-8">FEATURED CONTEXT COVERS</p>
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="aspect-square bg-white border border-gray-100 rounded-xl flex items-center justify-center text-[9px] text-gray-400 tracking-widest uppercase shadow-sm">
              Social Hub {i}
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 6: DYNAMIC COMPLETE YOUR LOOK SLIDER STRIP ── */}
      {product.relatedSlugs.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-xl tracking-widest uppercase text-gray-900 mb-12">Complete Your Look</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {product.relatedSlugs.map((rSlug) => {
              const relProduct = LOCAL_PRODUCTS_DATABASE[rSlug];
              if (!relProduct) return null;
              return (
                <Link key={relProduct.slug} to={`/products/${relProduct.slug}`} className="group flex flex-col items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 hover:border-[#482D1D]/10 transition-all shadow-sm">
                  <div className="w-full aspect-[4/3] bg-white rounded-xl overflow-hidden flex items-center justify-center border border-gray-100">
                    <img 
                      src={relProduct.variants[0].image} 
                      alt={relProduct.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102" 
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-900 tracking-wide uppercase font-medium group-hover:text-[#482D1D] transition-colors">{relProduct.name}</p>
                    <p className="text-[11px] text-[#7B4F2E] mt-0.5 font-medium">{relProduct.price}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ── FOOTER TRUST SIGNATURE HUB ── */}
      <footer className="w-full bg-white border-t border-gray-100 py-10 text-center text-xs text-gray-400 font-light">
        <div className="flex items-center justify-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#482D1D]/70" />
          <span>Secured, end-to-end verified luxury pipeline</span>
        </div>
      </footer>

    </main>
  );
}