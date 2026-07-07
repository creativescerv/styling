import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { BestSellers } from "../components/BestSellers";
import { ShopTheCollection } from "../components/ShopTheCollection"; 
import { ShopTheLook } from "../components/ShopTheLook";
import { Influencers } from "../components/Influencers";
import { FAQ } from "../components/FAQ";
import { Testimonials } from "../components/Testimonials";
import { Contact } from "../components/Contact";

export function Home() {
  return (
    <main className="bg-[#FFFFFF]">
      <div id="home"><Hero /></div>
      
      <div id="features"><Features /></div>
      <hr className="max-w-7xl mx-auto border-t border-[#482D1D]/10 px-4 sm:px-6 lg:px-8" />
      
      {/* 🌟 FIXED: Adicionada a ID correspondente que o Header procura para fazer o scroll suave */}
      <div id="BestSellers">
        <BestSellers />
      </div>
      <hr className="max-w-7xl mx-auto border-t border-[#482D1D]/10 px-4 sm:px-6 lg:px-8" />
      
      <ShopTheCollection />
      <hr className="max-w-7xl mx-auto border-t border-[#482D1D]/10 px-4 sm:px-6 lg:px-8" />

      <ShopTheLook />
      <hr className="max-w-7xl mx-auto border-t border-[#482D1D]/10 px-4 sm:px-6 lg:px-8" />
      
      {/* 🌟 DICA EXTRA: Adicionei a ID minúscula aqui também para garantir o funcionamento do popup redondo do Hero */}
      <div id="influencers">
        <Influencers />
      </div>
      <hr className="max-w-7xl mx-auto border-t border-[#482D1D]/10 px-4 sm:px-6 lg:px-8" />

      <FAQ />
      <hr className="max-w-7xl mx-auto border-t border-[#482D1D]/10 px-4 sm:px-6 lg:px-8" />

      <div id="testimonials"><Testimonials /></div>
      <hr className="max-w-7xl mx-auto border-t border-[#482D1D]/10 px-4 sm:px-6 lg:px-8" />
      
      <div id="contact"><Contact /></div>
    </main>
  );
}