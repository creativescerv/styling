import { Link } from "react-router";

import sb1 from "../../images/sb1.png";

import bb1 from "../../images/bb1.png";

import laptop1 from "../../images/laptop1.png";

import sedenaLogo from "../../images/sedenalogo.png";



const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };



const milestones = [

  { year: "2021", label: "Founded", body: "SEDENA was born from a sketch on a napkin and a passion for bags that actually work." },

  { year: "500+", label: "Happy Customers", body: "Women across the US who trust SEDENA for their everyday carry." },

  { year: "3", label: "Collections", body: "Each collection designed with a specific lifestyle in mind — compact, spacious, or work-ready." },

  { year: "100%", label: "Vegan", body: "Every material we use is cruelty-free. Always was, always will be." },

];



export function OurStory() {

  return (

    <section className="w-full bg-background" id="our-story">



      {/* ── 1. FULL-WIDTH DECLARATION BANNER ── */}

      <div className="w-full bg-[#482D1D] py-20 md:py-28 px-6 text-center relative overflow-hidden">

        {/* background texture */}

        <div className="absolute inset-0 opacity-5"

          style={{

            backgroundImage: "radial-gradient(circle, #FFEDE2 1.5px, transparent 1.5px)",

            backgroundSize: "28px 28px",

          }}

        />

        <div className="relative z-10 max-w-3xl mx-auto">

          <p className="text-[10px] tracking-[0.4em] text-[#FFEDE2]/50 uppercase mb-6" style={fontStyle}>

            Our Story

          </p>

          <h2

            className="text-3xl sm:text-4xl md:text-5xl text-[#FFEDE2] leading-snug mb-8"

            style={fontStyle}

          >

            We started with one bag<br className="hidden sm:block" /> and a big dream.

          </h2>

          <div className="w-12 h-px bg-[#FFEDE2]/30 mx-auto" />

        </div>

      </div>



      {/* ── 2. ASYMMETRIC SPLIT: image left, story right ── */}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">



          {/* Left: stacked images — editorial dual-image approach */}

          <div className="relative flex flex-col gap-4">

            <div className="w-full aspect-[4/5] bg-[#482D1D]/8 overflow-hidden">

              <img

                src={sb1}

                alt="SEDENA Small Crossbody Bag"

                className="w-full h-full object-contain p-8"

              />

            </div>

            {/* offset accent card */}

            <div className="absolute -bottom-6 -right-4 md:-right-8 w-2/5 aspect-square bg-[#482D1D] flex items-center justify-center shadow-xl">

              <img

                src={sedenaLogo}

                alt="SEDENA"

                className="w-[60%] object-contain brightness-200 opacity-80"

              />

            </div>

          </div>



          {/* Right: brand narrative */}

          <div className="flex flex-col gap-6 lg:pl-4 pt-8 lg:pt-0">

            <p className="text-[10px] tracking-[0.3em] text-[#482D1D] uppercase" style={fontStyle}>

              How it all began

            </p>

            <h3 className="text-2xl sm:text-3xl text-[#2e1a0e] leading-snug" style={fontStyle}>

              Designed by women,<br />for women.

            </h3>

            <p className="text-sm text-[#7B4F2E] leading-relaxed" style={fontStyle}>

              SEDENA was founded with one simple frustration: why is it so hard to find a bag that is both beautiful and actually functional? We were tired of choosing between style and practicality — so we stopped choosing.

            </p>

            <p className="text-sm text-[#7B4F2E] leading-relaxed" style={fontStyle}>

              Every SEDENA bag starts with a sketch and hours of conversation about how real women use their bags — what they carry, how they move, what makes them feel put-together without the effort. That obsession with details is what shapes every stitch, strap, and pocket.

            </p>



            {/* Founder quote */}

            <div className="border-l-2 border-[#482D1D] pl-5 py-1 mt-2">

              <p className="text-sm text-[#482D1D] leading-relaxed italic" style={fontStyle}>

                "I wanted a bag I could be proud of — one that felt luxurious without the luxury price tag. That's still what drives us every single day."

              </p>

              <p className="text-[10px] tracking-widest text-[#7B4F2E] uppercase mt-3" style={fontStyle}>

                — The SEDENA Founder

              </p>

            </div>



            <Link

              to="/products/small-crossbody-bag"

              className="self-start mt-2 text-[11px] tracking-[0.25em] uppercase border border-[#482D1D] text-[#482D1D] px-8 py-3 hover:bg-[#482D1D] hover:text-[#FFEDE2] transition-colors"

              style={fontStyle}

            >

              Discover Our Bags

            </Link>

          </div>

        </div>

      </div>



      {/* ── 3. MILESTONES STRIP ── */}

      <div className="w-full bg-[#FFE5D4]/30 py-16 md:py-20 px-4 sm:px-6 lg:px-8">

        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#482D1D]/10">

          {milestones.map(({ year, label, body }) => (

            <div key={label} className="bg-[#FFEDE2] p-8 flex flex-col gap-3">

              <p className="text-3xl md:text-4xl text-[#482D1D]" style={fontStyle}>{year}</p>

              <p className="text-[10px] tracking-[0.25em] text-[#482D1D] uppercase" style={fontStyle}>{label}</p>

              <p className="text-xs text-[#7B4F2E] leading-relaxed" style={fontStyle}>{body}</p>

            </div>

          ))}

        </div>

      </div>



      {/* ── 4. PHILOSOPHY PULL-QUOTE ── */}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">

        <div className="w-8 h-px bg-[#482D1D]/30 mx-auto mb-10" />

        <p

          className="text-2xl sm:text-3xl md:text-4xl text-[#2e1a0e] leading-relaxed"

          style={{ ...fontStyle, fontStyle: "italic" }}

        >

          "A great bag doesn't just hold your things.<br className="hidden md:block" />

          It holds your confidence."

        </p>

        <div className="w-8 h-px bg-[#482D1D]/30 mx-auto mt-10 mb-6" />

        <p className="text-[10px] tracking-[0.3em] text-[#7B4F2E] uppercase" style={fontStyle}>SEDENA — Est. 2021</p>

      </div>



      {/* ── 5. PRODUCT EDITORIAL GRID — "the collection" ── */}

      <div className="w-full bg-[#482D1D] py-16 md:py-24 px-4 sm:px-6 lg:px-8">

        <div className="max-w-6xl mx-auto">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">

            <div>

              <p className="text-[10px] tracking-[0.3em] text-[#FFEDE2]/50 uppercase mb-3" style={fontStyle}>The Collection</p>

              <h3 className="text-2xl sm:text-3xl text-[#FFEDE2]" style={fontStyle}>Every bag. Every story.</h3>

            </div>

            <Link

              to="/products/small-crossbody-bag"

              className="self-start sm:self-auto text-[10px] tracking-[0.25em] uppercase border border-[#FFEDE2]/30 text-[#FFEDE2] px-6 py-2.5 hover:border-[#FFEDE2] transition-colors flex-shrink-0"

              style={fontStyle}

            >

              Shop All →

            </Link>

          </div>



          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

            {[

              { img: sb1, name: "Small Crossbody Bag", sub: "Your everyday essential", slug: "small-crossbody-bag", price: "$58" },

              { img: bb1, name: "Large Crossbody Bag", sub: "For the woman who carries it all", slug: "large-crossbody-bag", price: "$74" },

              { img: laptop1, name: "Laptop Tote Bag", sub: "Work-ready, weekend-worthy", slug: "laptop-tote-bag", price: "$89" },

            ].map(({ img, name, sub, slug, price }) => (

              <Link key={slug} to={`/products/${slug}`} className="group flex flex-col gap-4">

                <div className="aspect-[3/4] bg-[#FFEDE2]/10 flex items-center justify-center overflow-hidden">

                  <img

                    src={img}

                    alt={name}

                    className="w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-105"

                  />

                </div>

                <div className="flex justify-between items-end">

                  <div>

                    <p className="text-xs text-[#FFEDE2] tracking-wider uppercase group-hover:text-[#FFE5D4] transition-colors" style={fontStyle}>{name}</p>

                    <p className="text-[10px] text-[#FFEDE2]/50 mt-0.5" style={fontStyle}>{sub}</p>

                  </div>

                  <p className="text-sm text-[#FFEDE2]/70" style={fontStyle}>{price}</p>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </div>



    </section>

  );

}