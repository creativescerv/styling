import { Link } from "react-router";
import { Play } from "lucide-react";
import sb1 from "../../images/sb1.png";
import bb1 from "../../images/bb1.png";
import laptop1 from "../../images/laptop1.png";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

const looks = [
  {
    image: bb1,
    label: "The Work Day Tote",
    tag: "Laptop Tote Bag",
    slug: "laptop-tote-bag",
    isVideo: false,
  },
  {
    image: sb1,
    label: "Your Everyday Carry",
    tag: "Small Crossbody Bag",
    slug: "small-crossbody-bag",
    isVideo: true,
  },
  {
    image: laptop1,
    label: "Weekend Errands",
    tag: "Large Crossbody Bag",
    slug: "large-crossbody-bag",
    isVideo: false,
  },
  {
    image: sb1,
    label: "Evening Out",
    tag: "Small Crossbody Bag",
    slug: "small-crossbody-bag",
    isVideo: true,
  },
];

export function ShopTheLook() {
  return (
    /* 🌟 FIXED: Seção ocupa 100% da tela e sem paddings laterais rígidos */
    <section className="w-full bg-white pt-16 pb-24 border-t border-gray-100">
      
      {/* Título Centralizado */}
      <div className="text-center mb-10 md:mb-14 px-4">
        <p className="text-[10px] tracking-[0.3em] text-[#482D1D] uppercase mb-2" style={fontStyle}>
          Style Inspiration
        </p>
        <h2 className="text-2xl sm:text-3xl text-[#2e1a0e]" style={fontStyle}>Shop the Look</h2>
      </div>

      {/* ─── GRID EDITORIAL EXTRA-LARGO (SANGUÍNEO TOTAL) ─── */}
      {/* 🌟 FIXED: w-full puro, grid fixado com gap mínimo de 1 para colar os blocos, sem margens laterais */}
      <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-1 items-stretch">
        {looks.map((look, i) => (
          <Link key={i} to={`/products/${look.slug}`} className="group relative flex flex-col w-full h-full">
            
            {/* Container da Imagem */}
            {/* 🌟 FIXED: Todas ganharam aspect-[3/4] rígido e rounded-none para tamanhos rigorosamente iguais e gigantes */}
            <div className="relative aspect-[3/4] w-full bg-gray-50 rounded-none overflow-hidden">
              <img
                src={look.image}
                alt={look.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Indicador de Play centralizado */}
              {look.isVideo && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-10 h-10 rounded-none bg-white/80 flex items-center justify-center shadow-md group-hover:bg-white transition-colors">
                    <Play className="h-4 w-4 text-[#482D1D] ml-0.5" />
                  </div>
                </div>
              )}

              {/* Legenda interna flutuante (Estilo Minimalista de Luxo) */}
              {/* Como as fotos ocupam a tela inteira, colocar os textos flutuando na base da foto evita quebrar o grid sanguíneo */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 flex flex-col gap-0.5 text-left text-white opacity-90 group-hover:opacity-100 transition-opacity">
                <p className="text-[9px] sm:text-[10px] tracking-wider uppercase font-medium" style={fontStyle}>
                  {look.tag}
                </p>
                <p className="text-[8px] sm:text-[9px] text-gray-200 font-light" style={fontStyle}>
                  {look.label}
                </p>
              </div>

              {/* Hover overlay suave */}
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </div>

          </Link>
        ))}
      </div>

      {/* Botão de Ação Inferior */}
      <div className="text-center mt-12 px-4">
        <Link
          to="/all-bags" 
          className="inline-block text-[10px] tracking-[0.25em] uppercase bg-[#482D1D] text-[#FFEDE2] px-10 py-3.5 rounded-none hover:bg-[#2e1a0e] transition-colors"
          style={fontStyle}
        >
          Shop All Bags
        </Link>
      </div>

    </section>
  );
}