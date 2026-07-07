import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  HelpCircle,
} from "lucide-react";
import { useNavigate } from "react-router";

// 🌟 IMPORTAÇÃO DO LOGO: Trocando o ícone genérico do robô pelo asset corporativo
import logoWidget from "../../images/logo4.png";

const fontStyle = {
  fontFamily: "'Fahkwang', sans-serif",
  fontWeight: 400,
};

type Message = {
  from: "bot" | "user";
  text: string;
};

const INITIAL_MESSAGES: Message[] = [
  {
    from: "bot",
    text: "Hi! Welcome to SEDENA 👜 How can I help you today?",
  },
];

const QUICK_REPLIES = [
  "Track my order",
  "Return policy",
  "Which bag fits a laptop?",
  "Shipping info",
];

const AUTO_REPLIES: Record<string, string> = {
  "track my order":
    "To track your order, please email us at support@sedena.com with your order number and we'll get back to you within a few hours!",
  "return policy":
    "We offer hassle-free returns within 30 days of purchase. Items must be unused and in original condition. Contact us to start a return.",
  "which bag fits a laptop?":
    'Our Laptop Tote Bag fits laptops up to 15". It has a padded interior sleeve and extra pockets for all your essentials!',
  "shipping info":
    "We ship free within the US on all orders! Standard delivery takes 3–5 business days. Expedited options are available at checkout.",
  hello: "Hi! Welcome to SEDENA 👜 How can I help you today?",
  "i want to buy from Sedena":
    "Great! Can I show you our latest products?",
};

function getBotReply(input: string): string {
  const lower = input.toLowerCase().trim();
  for (const key of Object.keys(AUTO_REPLIES)) {
    if (lower.includes(key.split(" ")[0]) || lower === key) {
      return AUTO_REPLIES[key];
    }
  }
  return "Thanks for reaching out! Our team will get back to you shortly. You can also email us at support@sedena.com 💌";
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function forceOpenWidget() {
      setOpen(true);
    }
    window.addEventListener("open-sedena-chat-widget", forceOpenWidget);
    return () => window.removeEventListener("open-sedena-chat-widget", forceOpenWidget);
  }, []);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, typing]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = {
      from: "user",
      text: text.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: getBotReply(text) },
      ]);
    }, 900);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleGoToSupportPage() {
    setOpen(false);
    navigate("/support");
  }

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {/* Chat panel */}
      {open && (
        <div
          className="w-[340px] sm:w-[380px] bg-[#FFFFFF] shadow-2xl flex flex-col overflow-hidden border border-[#482D1D]/15"
          style={{ borderRadius: "16px", maxHeight: "520px" }}
        >
          {/* Header */}
          <div className="bg-[#482D1D] px-5 py-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              {/* 🌟 AJUSTADO: Trocado o ícone de robô <Bot /> pela imagem customizada logo4.png */}
              <div className="w-8 h-8 bg-[#FFFFFF]/10 rounded-full flex items-center justify-center overflow-hidden p-1">
                <img 
                  src={logoWidget} 
                  alt="SEDENA Logo" 
                  className="w-full h-full object-contain brightness-200"
                />
              </div>
              <div>
                <p className="text-[11px] text-[#FFEDE2] tracking-widest uppercase" style={fontStyle}>
                  SEDENA Support
                </p>
                <p className="text-[9px] text-[#FFEDE2]/60 tracking-wider" style={fontStyle}>
                  Typically replies instantly
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 ml-auto mr-1">
              <button
                onClick={handleGoToSupportPage}
                className="text-[9px] text-[#FFEDE2]/70 hover:text-[#FFEDE2] transition-colors flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-md tracking-wider uppercase font-medium"
                style={fontStyle}
              >
                <HelpCircle className="h-3 w-3" /> Help Center →
              </button>
              <button onClick={() => setOpen(false)} className="text-[#FFEDE2]/60 hover:text-[#FFEDE2] transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 min-h-0" style={{ maxHeight: "320px" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`px-4 py-2.5 text-xs leading-relaxed max-w-[80%] ${
                    msg.from === "user"
                      ? "bg-[#482D1D] text-[#FFEDE2]"
                      : "bg-white/70 text-gray-800 border border-[#482D1D]/10"
                  }`}
                  style={{ ...fontStyle, borderRadius: "8px" }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="px-4 py-3 bg-white/70 border border-[#482D1D]/10 flex gap-1 items-center" style={{ borderRadius: "8px" }}>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 bg-[#482D1D]/40 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          <div className="px-4 pb-2 flex gap-2 flex-wrap flex-shrink-0">
            {QUICK_REPLIES.map((r) => (
              <button
                key={r}
                onClick={() => sendMessage(r)}
                className="text-[9px] tracking-widest uppercase border border-[#482D1D]/30 text-[#482D1D] px-3 py-1.5 rounded-md hover:bg-[#482D1D] hover:text-[#FFEDE2] transition-colors"
                style={fontStyle}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="px-4 pb-4 pt-2 flex gap-2 flex-shrink-0 border-t border-[#482D1D]/10">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-white/60 border border-[#482D1D]/20 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#482D1D]/50 transition-colors placeholder:text-gray-400"
              style={{ ...fontStyle, borderRadius: "6px" }}
            />
            <button type="submit" className="bg-[#482D1D] text-[#FFEDE2] px-3 py-2 hover:bg-[#3a2416] transition-colors flex items-center justify-center" style={{ borderRadius: "6px" }}>
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

     {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 bg-[#482D1D] text-[#FFEDE2] flex items-center justify-center shadow-lg hover:bg-[#3a2416] transition-colors relative overflow-hidden"
        style={{ borderRadius: "50%" }}
        aria-label="Open chat"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          /* 🌟 AJUSTADO: Substituído o ícone <MessageCircle /> pela imagem logo4.png customizada */
          <img 
            src={logoWidget} 
            alt="Open Chat" 
            className="w-6 h-6 object-contain brightness-200" 
          />
        )}
        
        {!open && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#FFEDE2] text-[#482D1D] text-[9px] rounded-full flex items-center justify-center font-bold shadow-sm">
            1
          </span>
        )}
      </button>
    </div>
  );
}