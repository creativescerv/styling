import { Instagram, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";

// ─── IMPORTS DOS ASSETS ATUALIZADOS ──────────────────────────────────────────
import sb1 from "../../images/sb1.png";
import bb1 from "../../images/bb1.png";
import laptop1 from "../../images/laptop1.png";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

const influencers = [
  { 
    handle: "@robertakguilherme", 
    image: sb1, 
    productName: "CROSSBODY BAG - ONYX", 
    productImg: sb1,
    productSlug: "anti-theft-crossbody-bag"
  },
  { 
    handle: "@mariaeduardaww", 
    image: bb1, 
    productName: "THE SIDEKICK COGNAC", 
    productImg: bb1,
    productSlug: "large-crossbody-bag"
  },
  { 
    handle: "@beatrizbadziack", 
    image: laptop1, 
    productName: "LAPTOP TOTE - BURGUNDY", 
    productImg: laptop1,
    productSlug: "laptop-tote-bag"
  },
  { 
    handle: "@mirellamatthye", 
    image: sb1, 
    productName: "CROSSBODY BAG - IVORY", 
    productImg: sb1,
    productSlug: "anti-theft-crossbody-bag"
  },
  { 
    handle: "@anasstein", 
    image: bb1, 
    productName: "THE SIDEKICK ESPRESSO", 
    productImg: bb1,
    productSlug: "large-crossbody-bag"
  },
];

export function Influencers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 280;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 relative group/section border-t border-gray-100">
      <div className="max-w-7xl mx-auto">

        {/* Título da Seção Simplificado e Centralizado como na Referência */}
        <div className="text-center mb-10">
          <h2 className="text-sm tracking-[0.25em] font-medium text-gray-900 uppercase" style={fontStyle}>
            INFLUENCERS
          </h2>
        </div>

        {/* Container Relativo para prender as setas flutuantes extremas */}
        <div className="relative w-full">
          
          {/* Seta de navegação Esquerda */}
          <button 
            onClick={() => scroll("left")}
            className="absolute left-0 top-[40%] -translate-y-1/2 z-30 bg-white/90 p-2 shadow-md hover:bg-white transition-all opacity-0 group-hover/section:opacity-100 cursor-pointer hidden sm:block"
          >
            <ChevronLeft className="h-4 w-4 text-gray-800" />
          </button>

          {/* Seta de navegação Direita */}
          <button 
            onClick={() => scroll("right")}
            className="absolute right-0 top-[40%] -translate-y-1/2 z-30 bg-white/90 p-2 shadow-md hover:bg-white transition-all opacity-0 group-hover/section:opacity-100 cursor-pointer hidden sm:block"
          >
            <ChevronRight className="h-4 w-4 text-gray-800" />
          </button>

          {/* Slider Horizontal da Coleção de Influencers */}
          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-4 w-full"
          >
            {influencers.map((inf, i) => (
              <div 
                key={i} 
                className="flex-none w-[72vw] sm:w-[40vw] lg:w-[236px] snap-start flex flex-col gap-3"
              >
                {/* ── CARD PRINCIPAL DA MÍDIA (Proporção 9:16 de Reels/Stories) ── */}
                {/* 🌟 FIXED: Trocado rounded-2xl por rounded-xl e fixado em aspect-[9/16] rigoroso */}
                <div className="relative aspect-[9/16] w-full bg-gray-50 rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
                  <img
                    src={inf.image}
                    alt={inf.handle}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {/* 🌟 FIXED: Marcador de @handle posicionado exatamente no topo centralizado por um badge translúcido */}
                  <div className="absolute top-4 inset-x-0 flex justify-center px-4">
                    <span 
                      className="bg-black/30 backdrop-blur-md text-white text-[10px] font-medium tracking-wide py-1 px-3 rounded-full select-none"
                      style={fontStyle}
                    >
                      {inf.handle}
                    </span>
                  </div>

                  {/* Instagram Overlay sutil */}
                  <div className="absolute bottom-3 right-3 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center shadow-sm opacity-60 group-hover:opacity-100 transition-opacity">
                    <Instagram className="h-3 w-3 text-gray-800" />
                  </div>
                </div>

                {/* ── 🌟 FIXED: BOX DE PRODUTO INTEGRADO (LOGO ABAIXO DA IMAGEM) ── */}
                <Link 
                  to={`/products/${inf.productSlug}`}
                  className="w-full border border-gray-200/80 bg-white p-2 rounded-lg flex items-center gap-2.5 hover:border-gray-400 transition-colors"
                >
                  {/* Miniatura Quadrada */}
                  <div className="w-9 h-9 bg-gray-50 flex items-center justify-center overflow-hidden rounded-md flex-shrink-0 border border-gray-100">
                    <img src={inf.productImg} alt="" className="w-full h-full object-contain mix-blend-multiply p-0.5" />
                  </div>
                  
                  {/* Nome do Produto Reduzido */}
                  <div className="flex-1 min-w-0 text-left">
                    <p 
                      className="text-[9px] font-medium tracking-wider text-gray-800 uppercase truncate" 
                      style={fontStyle}
                    >
                      {inf.productName}
                    </p>
                  </div>
                </Link>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}