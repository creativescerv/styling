import { useState, useRef } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─── ASSET IMPORTS SYNCHRONIZED WITH DATABASE ───────────────────────────────
import SB_Hero_Black from "../../images/SB_Hero_Black.jpg";
import BB_Hero_Black from "../../images/BB_Hero_Black.jpg";
import LP_Hero_Black from "../../images/laptop1.png";
import STRAP_Hero_Black_Eyelet from "../../images/STRAP_Hero_Black_Eyelet.jpg";
import Charm_Hero_H from "../../images/Charm_Hero_H.jpg";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

const tabs = ["BEST SELLERS", "NEW", "TOTES"];

// 🌟 BASE DE DADOS SINCRONIZADA E REORGANIZADA POR CATEGORIAS/TABS
const ALL_PRODUCTS = [
  {
    slug: "anti-theft-crossbody-bag",
    name: "Small Crossbody Bag - Black",
    price: "$50.90 USD",
    image: SB_Hero_Black,
    badge: "Best Seller",
    colors: ["#1C1C1C", "#8A5229", "#FDFBF7", "#A66D44", "#4A2F1B"],
    categories: ["BEST SELLERS"]
  },
  {
    slug: "large-crossbody-bag",
    name: "Large Crossbody Bag - Dark Brown",
    price: "$64.90 USD",
    image: BB_Hero_Black,
    badge: "Best Seller",
    colors: ["#9E6F43", "#422817", "#111111", "#B07D54", "#4F3321"],
    categories: ["BEST SELLERS"]
  },
  {
    slug: "laptop-tote-bag",
    name: "Laptop Tote Bag - Burgundy",
    price: "$72.90 USD",
    image: LP_Hero_Black,
    badge: "Top Pick",
    colors: ["#5C061C", "#8B5A2B", "#3D2314", "#1A1A1A"],
    categories: ["BEST SELLERS", "TOTES"]
  },
  {
    slug: "straps",
    name: "Sedena Bag Straps - Black Eyelet",
    price: "$29.00 USD",
    image: STRAP_Hero_Black_Eyelet,
    badge: "Essential",
    colors: ["#222222", "#EBEBEB", "#A39E8D", "#C29B69", "#D67F38"],
    categories: ["BEST SELLERS", "NEW"]
  },
  {
    slug: "charms",
    name: "Signature Tote Bag Charms - Hearts",
    price: "$19.00 USD",
    image: Charm_Hero_H,
    badge: "Luxury Accent",
    colors: ["#D9A0A0", "#B89075"],
    categories: ["NEW"]
  }
];

export function BestSellers() {
  const [activeTab, setActiveTab] = useState("BEST SELLERS");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // 🌟 LÓGICA DE FILTRAGEM DINÂMICA ASSOCIADA AOS MENUS
  const filteredProducts = ALL_PRODUCTS.filter((product) =>
    product.categories.includes(activeTab)
  );

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 420;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full bg-white pt-2 pb-16 px-4 sm:px-6 lg:px-8 relative group/section">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Tabs de Navegação */}
        <div className="flex justify-center items-center gap-8 mt-2 mb-10 border-b border-gray-100 pb-4 select-none">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[11px] tracking-[0.2em] font-medium transition-all cursor-pointer ${
                activeTab === tab
                  ? "text-[#482D1D] border-b border-[#482D1D] pb-4 -mb-[17px]"
                  : "text-gray-400 hover:text-gray-600"
              }`}
              style={fontStyle}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Container Principal do Carrossel */}
      <div className="relative w-full max-w-7xl mx-auto">
        
        {/* SETA ESQUERDA */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-2 top-[40%] -translate-y-1/2 z-30 bg-white/95 hover:bg-white text-gray-900 border border-gray-100 p-3 shadow-md transition-all opacity-0 group-hover/section:opacity-100 hidden sm:flex items-center justify-center cursor-pointer rounded-none"
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* SETA DIREITA */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-2 top-[40%] -translate-y-1/2 z-30 bg-white/95 hover:bg-white text-gray-900 border border-gray-100 p-3 shadow-md transition-all opacity-0 group-hover/section:opacity-100 hidden sm:flex items-center justify-center cursor-pointer rounded-none"
          aria-label="Scroll right"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Listagem em Carrossel Flutuante Baseada no Filtro Ativo */}
        <div 
          ref={scrollContainerRef}
          className="w-full flex gap-8 overflow-x-auto pb-6 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {filteredProducts.map((p) => (
            <div 
              key={p.slug} 
              className="group flex flex-col gap-4 relative flex-shrink-0 w-[85vw] sm:w-[48vw] lg:w-[380px] snap-start"
            >
              {/* Container de Imagem */}
              <Link to={`/products/${p.slug}`} className="relative aspect-square overflow-hidden bg-[#FAFAFA] block rounded-none">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.025]"
                />
                {p.badge && (
                  <div className="absolute top-0 right-0 bg-[#FADCDD] text-[#482D1D] text-[8px] tracking-wider uppercase px-2.5 py-1 font-medium select-none" style={fontStyle}>
                    {p.badge}
                  </div>
                )}
              </Link>

              {/* Informações Textuais */}
              <div className="flex flex-col gap-1 text-left select-none px-1">
                <p className="text-[11px] tracking-[0.1em] font-medium text-gray-900 uppercase truncate" style={fontStyle}>{p.name}</p>
                <p className="text-[12px] text-gray-500 font-light" style={fontStyle}>{p.price}</p>
              </div>

              {/* Seletores de Cores */}
              <div className="flex items-center gap-1.5 flex-wrap px-1">
                {p.colors.map((color, idx) => (
                  <span
                    key={idx}
                    className={`w-3.5 h-3.5 rounded-full border border-gray-200 cursor-pointer hover:scale-110 transition-transform ${
                      idx === 0 ? "ring-1 ring-[#482D1D] ring-offset-1" : ""
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
                <span className="text-[10px] text-gray-400 font-light ml-0.5" style={fontStyle}>+</span>
              </div>

              {/* Condicional de Lista de Espera Exclusivo para os Itens Específicos */}
              {p.slug === "straps" && activeTab === "BEST SELLERS" && (
                <div className="mt-2 w-full flex flex-col items-start gap-1.5 px-1 animate-in fade-in duration-300">
                  <span className="text-[9px] font-bold text-gray-900 tracking-wider" style={fontStyle}>Join the waitlist!</span>
                  <form onSubmit={(e) => e.preventDefault()} className="flex w-full items-center border border-gray-200 rounded-none overflow-hidden h-8 bg-white">
                    <input type="email" placeholder="Email" value={waitlistEmail} onChange={(e) => setWaitlistEmail(e.target.value)} className="flex-1 bg-transparent px-2.5 text-[10px] h-full outline-none text-gray-800 placeholder:text-gray-300" style={fontStyle} />
                    <button type="submit" className="bg-[#482D1D] text-white text-[9px] tracking-wider font-medium px-4 h-full uppercase hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap rounded-none" style={fontStyle}>Join</button>
                  </form>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}