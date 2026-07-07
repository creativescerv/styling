import { Menu, X, ChevronDown, User, Search, ShoppingBag, Percent, TrendingUp, MessageSquare, Mail, UserCheck, CreditCard, Truck, RefreshCw, ClipboardList, HelpCircle, Phone, Clock } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import logoImg from "../../images/logo.png";
import { useCart } from "../context/CartContext";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

const storeProducts = [
  { name: "Anti-Theft Crossbody Bag", slug: "anti-theft-crossbody-bag" },
  { name: "Large Crossbody Bag", slug: "large-crossbody-bag" },
  { name: "Laptop Tote Bag", slug: "laptop-tote-bag" },
  { name: "Signature Tote Charms", slug: "charms" },
  { name: "Sedena Bag Straps", slug: "straps" }
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bagsOpen, setBagsOpen] = useState(false);
  const [accessoriesOpen, setAccessoriesOpen] = useState(false);
  
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [scrolledDown, setScrolledDown] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchPopup, setShowSearchPopup] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showSupportPopup, setShowSupportPopup] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { count, openDrawer } = useCart();

  useEffect(() => {
    function handleScrollThreshold() {
      if (window.scrollY > 40) {
        setScrolledDown(true);
      } else {
        setScrolledDown(false);
        setDesktopMenuOpen(false);
      }
    }
    window.addEventListener("scroll", handleScrollThreshold);
    return () => window.removeEventListener("scroll", handleScrollThreshold);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchPopup(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
      }
      if (desktopMenuRef.current && !desktopMenuRef.current.contains(event.target as Node)) {
        setDesktopMenuOpen(false);
      }
      if (supportRef.current && !supportRef.current.contains(event.target as Node)) {
        setShowSupportPopup(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function closeMobile() {
    setMobileMenuOpen(false);
    setDesktopMenuOpen(false);
    setBagsOpen(false);
    setAccessoriesOpen(false);
  }

  function goTo(path: string) {
    closeMobile();
    setShowSearchPopup(false);
    setShowUserDropdown(false);
    setShowSupportPopup(false);
    navigate(path);
  }

  const filteredProducts = storeProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FEF4DF] border-b border-[#482D1D]/10 shadow-sm transition-all duration-300">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-container {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .hover-trigger:hover::after {
          content: '';
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          height: 15px;
          background: transparent;
          z-index: 999;
        }
      `}</style>

      {/* ── TOP PROMOTION BAR ── */}
      <div 
        className={`w-full bg-[#482D1D] text-white text-[10px] tracking-widest overflow-hidden relative select-none transition-all duration-500 ease-in-out flex items-center justify-center text-center ${
          scrolledDown ? "opacity-0 max-h-0 py-0" : "opacity-100 max-h-12 py-2.5"
        }`} 
        style={fontStyle}
      >
        <span>♡ FREE SHIPPING ON ORDERS OVER $150! ♡</span>
      </div>

      {/* ── SUB-ROW 1: UTILITY STRIP BAR (🌟 COMPONENT LINKS CONNECTED) ── */}
      <div className="w-full bg-[#FEF4DF] border-b border-[#482D1D]/5 py-2 px-4 sm:px-6 lg:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-center items-center gap-6 text-[10px] text-[#482D1D] font-light">
          <button onClick={() => goTo("/order-tracking")} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer" style={fontStyle}>
            <Truck className="h-3.5 w-3.5 text-[#482D1D]" /> Order Tracking
          </button>
          <button onClick={() => goTo("/returns-exchanges")} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer" style={fontStyle}>
            <RefreshCw className="h-3.5 w-3.5 text-[#482D1D]" /> Returns & Exchanges
          </button>
          <button onClick={() => goTo("/my-orders")} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer" style={fontStyle}>
            <ClipboardList className="h-3.5 w-3.5 text-[#482D1D]" /> My Orders
          </button>
          <button onClick={() => goTo("/auth")} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer" style={fontStyle}>
            <User className="h-3.5 w-3.5 text-[#482D1D]" /> My Account
          </button>
          <button onClick={() => goTo("/support")} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer" style={fontStyle}>
            <HelpCircle className="h-3.5 w-3.5 text-[#482D1D]" /> Contact Us
          </button>
        </div>
      </div>

      {/* ── MAIN NAV CONTENT ROW ── */}
      <nav className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 bg-[#FEF4DF]">
        <div className="flex justify-between items-center w-full gap-4 lg:gap-8">
          
          <div className="flex items-center gap-1 relative" ref={desktopMenuRef}>
            {scrolledDown && (
              <div className="hidden md:block overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <button
                  onClick={() => setDesktopMenuOpen(!desktopMenuOpen)}
                  className="p-2 text-[#482D1D] rounded-full hover:bg-[#482D1D]/5 transition-colors cursor-pointer flex items-center justify-center mr-1"
                >
                  {desktopMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            )}

            <Link to="/" className="flex-shrink-0">
              <img src={logoImg} alt="SEDENA" className="h-10 md:h-12 w-auto object-contain" />
            </Link>
          </div>

          {/* Center: Search Field */}
          <div className="hidden md:flex items-center flex-1 max-w-xl mx-auto relative" ref={searchRef}>
            <div className="flex items-center bg-[#FEF4DF] rounded-full px-4 py-2.5 w-full border border-[#482D1D]/20 focus-within:border-[#482D1D]/50 transition-all">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchPopup(true);
                }}
                onFocus={() => setShowSearchPopup(true)}
                placeholder="Search products..."
                className="bg-transparent text-xs text-[#482D1D] placeholder:text-[#482D1D]/50 outline-none w-full pr-2 font-light"
                style={fontStyle}
              />
              <Search className="h-4 w-4 text-[#482D1D] flex-shrink-0 cursor-pointer" />
            </div>

            {showSearchPopup && (
              <div className="absolute top-full left-0 right-0 mt-3 w-full bg-[#FEF4DF] border border-[#482D1D]/15 shadow-xl rounded-2xl p-4 z-50 text-left flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
                <div>
                  <div className="flex items-center gap-1.5 text-[#482D1D] mb-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-[#482D1D]" />
                    <span className="text-[10px] tracking-widest font-bold uppercase text-[#482D1D]" style={fontStyle}>Search Results</span>
                  </div>
                  <div className="flex flex-col gap-1 max-h-48 overflow-y-auto">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => (
                        <button 
                          key={product.slug} 
                          onClick={() => goTo(`/products/${product.slug}`)} 
                          className="text-left text-xs text-[#482D1D]/80 hover:text-[#482D1D] hover:underline pl-1 font-light" 
                          style={fontStyle}
                        >
                          → {product.name}
                        </button>
                      ))
                    ) : (
                      <p className="text-xs text-[#482D1D]/50 pl-1 py-1" style={fontStyle}>No products found matching your search.</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Controls Segment */}
          <div className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
            <div className="relative hidden lg:block" ref={supportRef}>
              <button 
                onClick={() => setShowSupportPopup(!showSupportPopup)}
                className="flex items-center gap-2 text-left text-[#482D1D] group cursor-pointer"
              >
                <div className="p-2 bg-[#FEF4DF] group-hover:bg-[#FEF4DF]/80 transition-colors rounded-full border border-[#482D1D]/10">
                  <MessageSquare className="h-4.5 w-4.5 text-[#482D1D]" />
                </div>
                <div className="text-[10px] leading-tight">
                  <span className="block text-[#482D1D]/60 font-light" style={fontStyle}>Customer</span>
                  <span className="block font-semibold text-[#482D1D]" style={fontStyle}>Support Hub</span>
                </div>
              </button>

              {showSupportPopup && (
                <div className="absolute top-full right-0 mt-3 w-72 bg-[#FEF4DF] border border-[#482D1D]/15 shadow-xl rounded-xl p-5 z-50 text-left flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200 text-[#482D1D]">
                  
                  {/* WhatsApp Line — Zeros */}
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                    <div className="flex flex-col leading-tight">
                      <span className="text-xs font-bold" style={fontStyle}>WhatsApp:</span>
                      <span className="text-xs opacity-80 font-light" style={fontStyle}>(00) 00000-0000</span>
                    </div>
                  </div>

                  {/* Telephone Line — Zeros */}
                  <div className="flex items-start gap-3 border-t border-[#482D1D]/10 pt-3">
                    <Phone className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                    <div className="flex flex-col leading-tight">
                      <span className="text-xs font-bold" style={fontStyle}>Telephone:</span>
                      <span className="text-xs opacity-80 font-light" style={fontStyle}>(00) 00000-0000</span>
                    </div>
                  </div>

                  {/* E-mail Line */}
                  <div className="flex items-start gap-3 border-t border-[#482D1D]/10 pt-3">
                    <Mail className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                    <div className="flex flex-col leading-tight">
                      <span className="text-xs font-bold" style={fontStyle}>E-mail:</span>
                      <span className="text-xs opacity-80 font-light break-all" style={fontStyle}>support@sedena.com</span>
                    </div>
                  </div>

                  {/* Store Hours Line */}
                  <div className="flex items-start gap-3 border-t border-[#482D1D]/10 pt-3 mb-1">
                    <Clock className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                    <div className="flex flex-col leading-tight">
                      <span className="text-xs font-bold" style={fontStyle}>Store Support Hours:</span>
                      <span className="text-xs opacity-80 font-light" style={fontStyle}>From 09:00 to 18:30</span>
                    </div>
                  </div>

                  {/* 🌟 ACTION QUICK LINK CONNECTED */}
                  <button 
                    onClick={() => goTo("/order-tracking")}
                    className="w-full bg-black text-white text-center py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-black/90 transition-colors mt-1 cursor-pointer"
                    style={fontStyle}
                  >
                    Live Chat Assistant
                  </button>
                </div>
              )}
            </div>

            <div className="relative" ref={userDropdownRef}>
              <button 
                onClick={() => setShowUserDropdown(!showUserDropdown)} 
                className="flex items-center gap-2 text-left text-[#482D1D] group"
              >
                <div className="p-2 bg-[#FEF4DF] group-hover:bg-[#FEF4DF]/80 transition-colors rounded-full border border-[#482D1D]/10">
                  <User className="h-4.5 w-4.5 text-[#482D1D]" />
                </div>
                <div className="text-[10px] leading-tight hidden sm:block">
                  <span className="block text-[#482D1D]/60 font-light" style={fontStyle}>Hello, Welcome</span>
                  <span className="block font-semibold text-[#482D1D]" style={fontStyle}>
                    Sign In or <span className="underline font-bold">Register</span>
                  </span>
                </div>
              </button>

              {showUserDropdown && (
                <div className="absolute top-full right-0 mt-3 w-40 bg-[#FEF4DF] border border-[#482D1D]/15 shadow-xl rounded-xl py-1.5 z-50 text-left flex flex-col animate-in fade-in slide-in-from-top-1.5 duration-150">
                  <button onClick={() => goTo("/auth")} className="w-full text-left px-4 py-2 text-[10px] text-[#482D1D] hover:bg-[#FEF4DF]/40 transition-colors font-medium tracking-wide uppercase" style={fontStyle}>Login</button>
                  <button onClick={() => goTo("/auth")} className="w-full text-left px-4 py-2 text-[10px] text-[#482D1D] hover:bg-[#FEF4DF]/40 transition-colors font-medium tracking-wide uppercase" style={fontStyle}>Register</button>
                </div>
              )}
            </div>

            <button 
              onClick={openDrawer} 
              className="flex items-center gap-2 text-left text-[#482D1D] group"
              aria-label="Open Shopping Bag Summary"
            >
              <div className="relative p-2 bg-[#FEF4DF] group-hover:bg-[#FEF4DF]/80 transition-colors rounded-full border border-[#482D1D]/10">
                <ShoppingBag className="h-4.5 w-4.5 text-[#482D1D]" />
                <span className="absolute -top-1 -right-1 bg-[#482D1D] text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">{count}</span>
              </div>
              <div className="text-[10px] leading-tight hidden lg:block">
                <span className="block font-bold text-[#482D1D]" style={fontStyle}>My Shopping Bag</span>
                <span className="block text-[#482D1D]/60 font-light" style={fontStyle}>View Checkout</span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* ── HAMBURGER HORIZONTAL MEGA-MENU ── */}
      {desktopMenuOpen && scrolledDown && (
        <div className="w-full bg-[#FEF4DF] border-t border-b border-[#482D1D]/10 shadow-md py-5 transition-all duration-200 animate-in fade-in slide-in-from-top-2">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-5 gap-0 divide-x divide-[#482D1D]/15 text-[10px] font-normal text-[#482D1D] uppercase tracking-wider">
            
            <div className="px-6 flex flex-col gap-2">
              <button onClick={() => goTo("/")} className="text-left font-bold hover:opacity-70 transition-opacity" style={fontStyle}>HOME</button>
            </div>

            <div className="px-6 flex flex-col gap-1.5">
              <span className="block mb-1 font-bold tracking-widest text-[#482D1D]" style={fontStyle}>BAGS</span>
              <Link to="/all-bags" className="hover:opacity-70 transition-opacity" style={fontStyle}>All Bags</Link>
              <Link to="/products/anti-theft-crossbody-bag" className="hover:opacity-70 transition-opacity text-[10px]" style={fontStyle}>Small Crossbody Bag</Link>
              <Link to="/products/large-crossbody-bag" className="hover:opacity-70 transition-opacity text-[10px]" style={fontStyle}>Large Crossbody Bag</Link>
              <Link to="/products/laptop-tote-bag" className="hover:opacity-70 transition-opacity text-[10px]" style={fontStyle}>Laptop Tote Bag</Link>
            </div>

            <div className="px-6 flex flex-col gap-1.5">
              <span className="block mb-1 font-bold tracking-widest text-[#482D1D]" style={fontStyle}>ACCESSORIES</span>
              <Link to="/all-accessories" className="hover:opacity-70 transition-opacity" style={fontStyle}>All Accessories</Link>
              <Link to="/products/straps" className="hover:opacity-70 transition-opacity text-[10px]" style={fontStyle}>Replacement Straps</Link>
              <Link to="/products/charms" className="hover:opacity-70 transition-opacity text-[10px]" style={fontStyle}>Signature Charms</Link>
            </div>

            <div className="px-6 flex flex-col gap-2">
              <button onClick={() => goTo("/woven-suede-collection")} className="text-left font-bold hover:opacity-70 transition-opacity" style={fontStyle}>WOVEN SUEDE COLLECTION</button>
              <button onClick={() => goTo("/all-bags")} className="text-left font-bold hover:opacity-70 transition-opacity mt-1" style={fontStyle}>BEST SELLERS</button>
            </div>

            <div className="px-6 flex flex-col gap-2">
              <a href="https://www.amazon.com/stores/TravelEssentials" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity font-bold block" style={fontStyle}>AMAZON STORE</a>
            </div>

          </div>
        </div>
      )}

      {/* Categories Horizontal Navigation Bar */}
      <div 
        className={`hidden xl:block bg-[#FEF4DF] border-t border-[#482D1D]/10 transition-all duration-300 ease-in-out relative ${
          scrolledDown ? "max-h-0 opacity-0 py-0 border-t-transparent overflow-hidden" : "max-h-10 opacity-100 py-2"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-bold tracking-wider text-[#482D1D]" style={fontStyle}>
          <Link to="/" className="hover:text-black transition-colors uppercase">HOME</Link>
          
          {/* ── BAGS MEGAMENU ── */}
          <div className="relative inline-block hover-trigger group">
            <span className="hover:text-black transition-colors uppercase flex items-center gap-1 cursor-pointer text-[#482D1D]">
              BAGS <ChevronDown className="h-3 w-3 text-[#482D1D]" />
            </span>
            <div className="fixed top-auto left-0 right-0 w-full bg-[#FEF4DF] border-b border-[#482D1D]/10 shadow-md py-3.5 z-[9999] hidden group-hover:flex items-center justify-center gap-0 text-[10px] font-medium uppercase mt-1 border-t border-[#482D1D]/10 animate-in fade-in duration-100">
              <Link to="/all-bags" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>ALL SEDENA BAGS</Link>
              <Link to="/products/anti-theft-crossbody-bag" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>Small Crossbody Bag</Link>
              <Link to="/products/large-crossbody-bag" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>Large Crossbody Bag</Link>
              <Link to="/products/laptop-tote-bag" className="px-6 hover:text-black" style={fontStyle}>Laptop Tote Bag</Link>
            </div>
          </div>

          {/* ── ACCESSORIES MEGAMENU ── */}
          <div className="relative inline-block hover-trigger group">
            <span className="hover:text-black transition-colors uppercase flex items-center gap-1 cursor-pointer text-[#482D1D]">
              ACCESSORIES <ChevronDown className="h-3 w-3 text-[#482D1D]" />
            </span>
            <div className="fixed top-auto left-0 right-0 w-full bg-[#FEF4DF] border-b border-[#482D1D]/10 shadow-md py-3.5 z-[9999] hidden group-hover:flex items-center justify-center gap-0 text-[10px] font-medium uppercase mt-1 border-t border-[#482D1D]/10 animate-in fade-in duration-100">
              <Link to="/all-accessories" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>ALL ACCESSORIES</Link>
              <Link to="/products/straps" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>Sedena Bag Straps</Link>
              <Link to="/products/charms" className="px-6 hover:text-black" style={fontStyle}>Signature Tote Charms</Link>
            </div>
          </div>

          <Link to="/woven-suede-collection" className="hover:text-[#482D1D]/80 transition-colors uppercase text-[#482D1D]">WOVEN SUEDE COLLECTION</Link>
          <Link to="/all-bags" className="hover:text-[#482D1D]/80 transition-colors uppercase text-[#482D1D]">BEST SELLERS</Link>
          <a href="https://www.amazon.com/stores/TravelEssentials" target="_blank" rel="noopener noreferrer" className="hover:text-[#482D1D]/80 transition-colors uppercase text-[#482D1D]">AMAZON STORE</a>
        </div>
      </div>
    </header>
  );
}