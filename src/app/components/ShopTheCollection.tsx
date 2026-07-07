import { useState } from "react";
import { Link } from "react-router";

// ─── IMPORTS DE IMAGEM ───────────────────────────────────────────────
import lookMain from "../../images/laptop1.png"; // Imagem grande (Tote aberta/cenário)
import product1 from "../../images/LP_Hero_Black.jpg"; // Produto 1 da direita
import product2 from "../../images/SB_Hero_Black.jpg"; // Produto 2 da direita

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

const collectionProducts = [
  {
    slug: "laptop-tote-bag",
    name: "MULTITASKER BERRY",
    price: "$125.00 CAD",
    image: product1,
    badge: "Best Seller",
    colors: ["#5C2533", "#000000", "#482D1D", "#F7B5C6"],
    hasButton: false,
  },
  {
    slug: "tech-case-berry",
    name: "THE TECHED OUT CASE BERRY",
    price: "$39.00 CAD",
    image: product2,
    badge: null,
    colors: ["#5C2533", "#000000", "#482D1D", "#A3704C"],
    hasButton: true, 
  },
];

export function ShopTheCollection() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    /* 🌟 ADJUSTED: Removido os paddings laterais no container para permitir que a foto sangre nas bordas no mobile (w-full px-0) */
    <section className="w-full bg-white py-12 md:py-16 border-t border-gray-100">
      {/* 🌟 ADJUSTED: Removido o max-w-7xl e trocado por grid completo sem margens rígidas à esquerda */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* ─── BLOCO DA ESQUERDA: IMAGEM COMPLETA SEM BORDAS OU BOTÕES ─── */}
        {/* 🌟 ADJUSTED: Trocado rounded-sm por rounded-none e removido totalmente o mapeamento de hotspots (+) */}
        <div className="relative lg:col-span-6 w-full aspect-[4/4] sm:aspect-[1.1/1] lg:aspect-square overflow-hidden bg-gray-50 rounded-none">
          <img
            src={lookMain}
            alt="Shop the collection landscape"
            className="w-full h-full object-cover select-none pointer-events-none"
          />
        </div>

        {/* ─── BLOCO DA DIREITA: GRID DOS PRODUTOS INDIVIDUAIS (Com padding interno para não colar na tela) ─── */}
        <div className="lg:col-span-6 w-full flex flex-col gap-8 px-4 sm:px-6 lg:pr-12 lg:pl-4">
          
          <div className="grid grid-cols-2 gap-x-4 md:gap-x-6 gap-y-8 items-start">
            {collectionProducts.map((p, idx) => {
              const route = `/products/${p.slug}`;

              return (
                <div key={idx} className="flex flex-col gap-4 relative w-full">
                  
                  {/* Container da Imagem do Produto */}
                  <Link to={route} className="relative aspect-[1/1.1] overflow-hidden bg-[#FAFAFA] block">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-[1.01]"
                    />

                    {/* Badge de Destaque */}
                    {p.badge && (
                      <div className="absolute top-0 right-0 bg-[#FADCDD] text-[#482D1D] text-[8px] tracking-wider uppercase px-2 py-0.5 font-medium select-none" style={fontStyle}>
                        {p.badge}
                      </div>
                    )}
                  </Link>

                  {/* Informações de Texto */}
                  <div className="flex flex-col gap-0.5 text-left select-none">
                    <p className="text-[9px] sm:text-[10px] tracking-[0.05em] font-medium text-gray-900 uppercase truncate" style={fontStyle}>
                      {p.name}
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-gray-500 font-light" style={fontStyle}>
                      {p.price}
                    </p>
                  </div>

                  {/* Seletores de Paleta de Cores */}
                  <div className="flex items-center gap-1 flex-wrap">
                    {p.colors.map((color, cIdx) => (
                      <span
                        key={cIdx}
                        className={`w-3 h-3 rounded-full border border-gray-200 cursor-pointer hover:scale-105 transition-transform ${
                          cIdx === 0 ? "ring-1 ring-[#482D1D] ring-offset-1" : ""
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <span className="text-[9px] text-gray-400 font-light ml-0.5" style={fontStyle}>+</span>
                  </div>

                  {/* Botão de Compra Rápida */}
                  {p.hasButton && (
                    <button 
                      className="w-full bg-black text-white text-[9px] tracking-[0.15em] uppercase font-medium py-2 mt-1 hover:bg-black/90 transition-colors cursor-pointer rounded-sm select-none"
                      style={fontStyle}
                    >
                      ADD TO CART
                    </button>
                  )}

                </div>
              );
            })}
          </div>

          {/* Indicadores Lineares do Carrossel */}
          <div className="flex items-center justify-center lg:justify-end gap-2 mt-4 select-none">
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                onClick={() => setActiveSlide(dot)}
                className={`h-[2px] transition-all cursor-pointer ${
                  activeSlide === dot ? "w-6 bg-black" : "w-4 bg-gray-200 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}