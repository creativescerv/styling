import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import bb1 from "../../images/bb1.png";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

const faqs = [
  {
    q: "What materials are SEDENA bags made of?",
    a: "All SEDENA bags are made with premium vegan leather — durable, cruelty-free, and designed to look and feel like the real thing. Interior linings use suede or canvas depending on the style.",
  },
  {
    q: "Do you offer free shipping?",
    a: "Yes! All orders within the US ship free, with standard delivery in 3–5 business days. Expedited shipping options are available at checkout.",
  },
  {
    q: "What is your return policy?",
    a: "We offer hassle-free returns within 30 days of purchase. Items must be unused and in their original condition. Just reach out to us at support@sedena.com to start your return.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be modified or cancelled within 12 hours of placement. After that, the order enters fulfillment and cannot be changed. Contact us immediately at support@sedena.com.",
  },
  {
    q: "Are SEDENA bags available on Amazon?",
    a: "Yes! You can find a selection of our bags on Amazon with Prime shipping. Check our Amazon store for the latest availability.",
  },
  {
    q: "How do I care for my SEDENA bag?",
    a: "Wipe clean with a soft damp cloth. Avoid harsh chemicals or prolonged exposure to sunlight. Store in a cool, dry place when not in use — the dust bag included with your order works perfectly.",
  },
  {
    q: "Are the straps interchangeable between bags?",
    a: "Yes! All SEDENA bags use standard D-ring hardware, so any of our replacement straps will clip directly onto any bag in our collection.",
  },
];

function FAQItem({ q, a, open, toggle }: { q: string; a: string; open: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-[#482D1D]/10">
      <button
        onClick={toggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left"
      >
        <span className="text-sm text-[#2e1a0e] leading-snug" style={fontStyle}>{q}</span>
        <span className="flex-shrink-0 mt-0.5">
          {open
            ? <Minus className="h-4 w-4 text-[#482D1D]" />
            : <Plus className="h-4 w-4 text-[#482D1D]" />}
        </span>
      </button>
      {open && (
        <p className="text-sm text-[#7B4F2E] leading-relaxed pb-5 pr-8" style={fontStyle}>{a}</p>
      )}
    </div>
  );
}

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    /* 🌟 FIXED: Removido os paddings horizontais do container global para permitir sangramento total */
    <section className="w-full bg-[#FFFFFF] py-0">
      {/* 🌟 FIXED: Trocado max-w-6xl por w-full, e controlado o layout de colunas cruas sem margem esquerda artificial */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">

        {/* ─── BLOCO DA ESQUERDA: IMAGEM LIFESTYLE SANGUINEA (SEM BORDAS) ─── */}
        {/* 🌟 FIXED: Ocupa 6 das 12 colunas, possui rounded-none e ocupa 100% da altura visível adaptável */}
        <div className="hidden lg:block lg:col-span-6 relative bg-[#482D1D]/5 min-h-[600px] h-full">
          <img
            src={bb1}
            alt="SEDENA bag lifestyle"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />
        </div>

        {/* ─── BLOCO DA DIREITA: LISTAGEM DO FAQ (COM PADDING CONTROLADO) ─── */}
        {/* 🌟 FIXED: Ocupa as outras 6 colunas, recebendo padding interno elegante para leitura distanciada da borda direita */}
        <div className="col-span-1 lg:col-span-6 flex flex-col justify-center py-16 md:py-24 px-6 sm:px-12 lg:pl-16 lg:pr-24 bg-white">
          <p className="text-[10px] tracking-[0.3em] text-[#482D1D] uppercase mb-3" style={fontStyle}>FAQ</p>
          <h2 className="text-2xl sm:text-3xl text-[#2e1a0e] mb-8" style={fontStyle}>
            Frequently Asked<br />Questions
          </h2>

          <div className="w-full">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                q={faq.q}
                a={faq.a}
                open={openIdx === i}
                toggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>

          {/* Prompt de contato inferior */}
          <div className="mt-8 border-t border-[#482D1D]/10 pt-6">
            <p className="text-[10px] tracking-[0.3em] text-[#482D1D] uppercase mb-2" style={fontStyle}>Still have questions?</p>
            <p className="text-sm text-[#7B4F2E]" style={fontStyle}>
              Our team replies within 24 hours.<br />
              <a href="mailto:support@sedena.com" className="text-[#482D1D] underline underline-offset-2 hover:text-[#2e1a0e] transition-colors">
                support@sedena.com
              </a>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}