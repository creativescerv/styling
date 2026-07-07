import { useState } from "react";
// 🌟 Safe local media import mapping from your assets folder structure
import zebraVideo from "../../images/Zebra.mp4";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

export function About() {
  return (
    <section className="w-full relative overflow-hidden" id="about" style={{ minHeight: "480px" }}>

      {/* Video background backdrop panel targeting Zebra.mp4 asset */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={zebraVideo} type="video/mp4" />
      </video>

      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-[#1a0e08]/65" />

      {/* Content */}
      <div className="relative z-10 w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">

          <p className="text-[10px] tracking-[0.3em] text-[#FFF3EB]/60 uppercase mb-4" style={fontStyle}>
            Our Story
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#FFF3EB] mb-6 md:mb-8 leading-snug" style={fontStyle}>
            Crafted with intention.<br />Worn with purpose.
          </h2>

          <p className="text-sm text-[#FFF3EB]/80 leading-relaxed max-w-2xl mx-auto mb-4 md:mb-6" style={fontStyle}>
            SEDENA was born from a love of thoughtful design and everyday functionality. Every bag we create
            is a balance of refined aesthetics and real-world practicality — made for women who move through
            the world with confidence and style.
          </p>

          <p className="text-sm text-[#FFF3EB]/80 leading-relaxed max-w-2xl mx-auto mb-10 md:mb-12" style={fontStyle}>
            We source quality materials and work with skilled artisans who share our commitment to craft.
            From the crossbody you reach for every day to the tote that carries your whole world —
            each piece is designed to grow with you.
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-[#FFF3EB]/15 pt-8 md:pt-10 max-w-sm sm:max-w-md mx-auto">
            {[
              { stat: "100%", label: "Handcrafted" },
              { stat: "3+", label: "Collections" },
              { stat: "★ 4.9", label: "Avg. Rating" },
            ].map(({ stat, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <span className="text-lg sm:text-2xl text-[#FFF3EB]" style={fontStyle}>{stat}</span>
                <span className="text-[9px] sm:text-[10px] tracking-widest text-[#FFF3EB]/50 uppercase" style={fontStyle}>{label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}