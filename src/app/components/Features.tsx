import { useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ─── ASSET IMPORTS
import sb1 from "../../images/sb1.png";
import laptop1 from "../../images/laptop1.png";
import bb1 from "../../images/bb1.png";
import centerLogo from "../../images/logo1.png";
import freeShippingBadge from "../../images/freeshipping4.png"; 
import shopPayBadge from "../../images/shoppay.png"; 

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

const styleItems = [
  { name: "Backpacks", image: sb1, link: "/shop-all" },
  { name: "Totes", image: laptop1, link: "/laptop-tote-bag" },
  { name: "Weekenders", image: bb1, link: "/large-crossbody-bag" },
  { name: "Carry-Ons", image: sb1, link: "/shop-all" },
  { name: "Makeup Bags", image: laptop1, link: "/all-accessories" },
  { name: "Packing Cubes", image: bb1, link: "/all-accessories" },
];

export function Features() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [scrollPercentage, setScrollPercentage] = useState(0);

  // Função para calcular a posição real da barra de progresso baseado no scroll
  const updateScrollProgress = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      const totalScrollableWidth = scrollWidth - clientWidth;
      
      if (totalScrollableWidth > 0) {
        const percentage = (scrollLeft / totalScrollableWidth) * 100;
        setScrollPercentage(percentage);
      }
    }
  };

  // Garante o cálculo correto mesmo se a tela mudar de tamanho (Redimensionamento)
  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener("scroll", updateScrollProgress);
      window.addEventListener("resize", updateScrollProgress);
    }
    return () => {
      carousel?.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 340;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full bg-white py-0 group/section" id="features">
      
      {/* ── VALUE STRIP BANNER ROW ── */}
      <div className="w-full bg-[#FFFFFF] border-b border-[#482D1D]/10 py-5 px-4 sm:px-6 lg:px-8 z-10 relative">
        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-x-8 items-center justify-center text-[#482D1D]">
          <div className="flex items-center justify-center px-2">
            <img 
              src={freeShippingBadge} 
              alt="FREE SHIPPING" 
              className="h-10 w-auto object-contain" 
            />
          </div>
          <div className="flex items-center justify-center px-2 border-l border-[#482D1D]/10">
            <img 
              src={shopPayBadge} 
              alt="SHOP PAY" 
              className="h-10 w-auto object-contain" 
            />
          </div>
        </div>
      </div>

      {/* ── CAROUSEL WRAPPER WITH NAV ARROWS ── */}
      <div className="w-full max-w-9xl mx-auto px-4 sm:px-12 lg:px-16 pt-10 relative">
        
        {/* LEFT NAV ARROW */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-2 sm:left-4 top-[40%] -translate-y-1/2 z-30 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 p-2.5 shadow-md flex items-center justify-center cursor-pointer rounded-full transition-all opacity-0 group-hover/section:opacity-100"
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* RIGHT NAV ARROW */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-2 sm:right-4 top-[40%] -translate-y-1/2 z-30 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 p-2.5 shadow-md flex items-center justify-center cursor-pointer rounded-full transition-all opacity-0 group-hover/section:opacity-100"
          aria-label="Scroll right"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* CAROUSEL HORIZONTAL MOVEMENT BUFFER */}
        <div
          ref={carouselRef}
          onScroll={updateScrollProgress}
          className="w-full flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {styleItems.map((item, index) => (
            <div 
              key={index}
              className="snap-start flex flex-col gap-3 w-[70vw] sm:w-[32vw] md:w-[24vw] lg:w-[18vw] xl:w-[15.5vw] flex-shrink-0"
            >
              {/* Image Canvas Frame */}
              <Link
                to={item.link}
                className="w-full aspect-square bg-[#F5F5F5] overflow-hidden block border border-gray-100"
              >
                <img
                  src={item.image}
                  alt={item.name.toUpperCase()}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-103"
                />
              </Link>

              {/* Boxed Description Text Label */}
              {/* 🌟 FIXED: Styled the border layout color to explicitly use #482D1D, transparent inner stage backgrounds, and forced caps text configuration style matching your requirement */}
              <Link 
                to={item.link}
                className="w-full border-2 border-[#482D1D] bg-transparent hover:bg-[#482D1D]/5 transition-colors py-2 px-3 text-center block rounded-md"
              >
                <span 
                  className="text-[12px] sm:text tracking-widest text-[#482D1D] font-semibold uppercase block"
                  style={fontStyle}
                >
                  {item.name}
                </span>
              </Link>
            </div>
          ))}
        </div>

        {/* MOVING PROGRESS BAR INDICATOR */}
        <div className="w-full max-w-[240px] mx-auto h-[2px] bg-gray-200 mt-6 relative overflow-hidden rounded-full">
          <div 
            className="absolute top-0 left-0 bottom-0 w-1/3 bg-[#482D1D] rounded-full transition-transform duration-100 ease-out" 
            style={{ transform: `translateX(${scrollPercentage * 2}%)` }}
          />
        </div>
      </div>

      {/* ── CHOOSE YOUR STYLE HERO TITLE LABEL STRIP ── */}
      <div className="w-full text-center pt-14 md:pt-20 pb-2 px-4 bg-white">
        <h2
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xl sm:text-2xl md:text-3xl lg:text-[2rem] text-[#482D1D] tracking-[0.1em] uppercase font-light leading-none select-none"
          style={fontStyle}
        >
          <span>CHOOSE</span>
          <span className="font-bold">YOUR BAG</span>
          
          <span className="inline-flex items-center justify-center mx-1">
            <img 
              src={centerLogo} 
              alt="" 
              className="h-7 sm:h-8 md:h-10 w-auto object-contain" 
            />
          </span>

          <span>CHOOSE</span>
          <span className="font-bold">YOUR STYLE</span>
        </h2>
      </div>

    </section>
  );
}