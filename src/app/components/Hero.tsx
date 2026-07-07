import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; 
import hero1 from "../../images/hero1 (1).png";
import hero2 from "../../images/hero2 (2).png";
import hero3 from "../../images/hero3 (3).png";
import sb1 from "../../images/sb1.png"; 

const images = [hero1, hero2, hero3];

const baseFont = { fontFamily: "'Fahkwang', sans-serif" };
const fontStyleBold = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 500 };
const fontStyleLight = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 200 };

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Controle de intervalo automático do banner
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToInfluencers = () => {
    document.getElementById("influencers")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full flex flex-col bg-[#FFFFFF] mt-[112px] sm:mt-[120px] md:mt-[140px] min-h-[calc(100vh-112px)] sm:min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)]">
      
      {/* ── MAIN HERO CANVAS AREA ── */}
      <section className="relative flex-1 min-h-full w-full overflow-hidden bg-background flex flex-col justify-end">
        
        {/* Image Carousel Background Backdrop Stage */}
        <div className="absolute inset-0 z-0">
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={img}
                alt={`Hero Slide ${index + 1}`}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
          ))}
          {/* Shadow overlay layer for typography contrast */}
          <div className="absolute inset-0 bg-black/35 z-[1]" />
        </div>

        {/* SETA ESQUERDA (DESKTOP ONLY via hidden md:flex) */}
        <button
          onClick={handlePrev}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/15 backdrop-blur-md text-white border border-white/25 p-3 shadow-2xl items-center justify-center cursor-pointer hover:bg-white/25 rounded-none transition-colors hidden md:flex"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* SETA DIREITA (DESKTOP ONLY via hidden md:flex) */}
        <button
          onClick={handleNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/15 backdrop-blur-md text-white border border-white/25 p-3 shadow-2xl items-center justify-center cursor-pointer hover:bg-white/25 rounded-none transition-colors hidden md:flex"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* ── CONTENT BOX OVER THE TOP ── */}
        {/* 🌟 ADJUSTED: Increased padding bottom to move the text container upwards cleanly away from the footer elements */}
        <div className="relative z-20 w-full max-w-9xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col items-start text-left pt-60 pb-48 md:pb-56 select-none">
          <div className="flex flex-col items-start">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] text-white mb-5 leading-[1.12] tracking-wide uppercase">
              <span style={fontStyleBold} className="block">
                Carry your World
              </span>
              <span style={fontStyleLight} className="block opacity-70">
                in style.
              </span>
            </h1>
            
            <button
              onClick={scrollToFeatures}
              className="text-[10px] sm:text-[11px] tracking-[0.25em] text-white uppercase font-bold border-b-2 border-white pb-1.5 hover:opacity-80 transition-all cursor-pointer"
              style={baseFont}
            >
              SHOP NOW
            </button>
          </div>
        </div>

        {/* ── 🌟 FIXED: ABSOLUTE DECOUPLED INFLUENCER BUBBLE WINDOW node ── */}
        {/* Adjusted bottom position to precisely overlay and touch the pagination line context block element container */}
        <div className="absolute bottom-[2px] left-6 sm:left-12 lg:left-20 z-30 flex flex-col items-center animate-in fade-in duration-500">
          <button 
            onClick={scrollToInfluencers}
            className="relative w-14 h-14 sm:w-24 sm:h-24 rounded-full border-2 border-white p-0.5 shadow-xl bg-white/10 backdrop-blur-xs hover:scale-105 transition-transform cursor-pointer flex items-center justify-center"
            aria-label="Scroll to Influencer Features"
          >
            <span className="absolute inset-0 rounded-full border-2 border-white animate-ping opacity-40 pointer-events-none" />
            <div className="w-full h-full rounded-full overflow-hidden bg-gray-50 border border-black/10">
              <img 
                src={sb1} 
                alt="Featured Influencer" 
                className="w-full h-full object-cover scale-110 object-top" 
              />
            </div>
          </button>
        </div>

        {/* LOADING BARS INDICATORS MATRIX AT THE BOTTOM */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center items-center gap-2 px-6 max-w-[160px] mx-auto w-full">
          {images.map((_, index) => {
            const isCurrent = index === currentImageIndex;

            return (
              <button 
                key={index} 
                onClick={() => setCurrentImageIndex(index)}
                className={`h-[5px] flex-1 transition-all duration-300 rounded-full cursor-pointer ${
                  isCurrent ? "bg-white opacity-100" : "bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            );
          })}
        </div>

      </section>

    </div>
  );
}