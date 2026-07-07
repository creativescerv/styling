import logo1 from "../../images/logo4.png";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

const pillars = [
  { title: "Quality Materials", body: "Premium vegan leathers, woven fabrics, and durable hardware built to last through every season." },
  { title: "Thoughtful Design", body: "Every pocket, strap, and closure placed with intention — beautiful outside, functional inside." },
  { title: "Free Shipping", body: "All US orders ship free, fast, and tracked right to your door." },
  { title: "Easy Returns", body: "Return within 30 days, no questions asked. We want you to be completely happy." },
];

export function Services() {
  return (
    <section className="w-full bg-[#482D1D] py-16 md:py-24 px-4 sm:px-6 lg:px-8" id="services">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center justify-center gap-8 mb-12 md:mb-16 opacity-50">
          <img src={logo1} alt="Sedena mark" className="h-8 md:h-10 w-auto object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>

        <p className="text-center text-[10px] tracking-[0.3em] text-[#FFEDE2]/60 uppercase mb-3" style={fontStyle}>
          Why SEDENA
        </p>
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl text-[#FFEDE2] mb-10 md:mb-16" style={fontStyle}>
          Built around you.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#FFEDE2]/10">
          {pillars.map(({ title, body }) => (
            <div key={title} className="bg-[#482D1D] p-6 md:p-8 flex flex-col gap-4">
              <div className="w-8 h-px bg-[#FFEDE2]/40" />
              <h3 className="text-xs text-[#FFEDE2] tracking-wider uppercase" style={fontStyle}>{title}</h3>
              <p className="text-xs text-[#FFEDE2]/70 leading-relaxed" style={fontStyle}>{body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
