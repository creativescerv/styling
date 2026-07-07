import { Menu, X, ChevronDown, User, Search, ShoppingBag, Truck, RefreshCw, ClipboardList, HelpCircle, MessageSquare, Mail, Phone, Clock, TrendingUp } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import logoImg from "../../images/logo6.png";
import freeShippingImg from "../../images/freeshipping.png";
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
  }

  function goTo(path: string) {
    closeMobile();
    setShowSearchPopup(false);
    setShowUserDropdown(false);
    setShowSupportPopup(false);
    navigate(path);
  }

  // 🌟 UNIVERSAL REDIRECTION FIX: Forces navigation to home first, then handles smooth scrolling to anchor link section
  function handleGoToBestSellers() {
    closeMobile();
    setShowSearchPopup(false);
    setShowUserDropdown(false);
    setShowSupportPopup(false);
    
    navigate("/");
    setTimeout(() => {
      document.getElementById("BestSellers")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  }

  const filteredProducts = storeProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#482D1D]/10 shadow-sm transition-all duration-300">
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
        className={`w-full bg-[#482D1D] text-[#FEF4DF] text-[10px] tracking-widest relative select-none transition-all duration-300 ease-in-out px-4 sm:px-6 lg:px-8 ${
          scrolledDown ? "opacity-0 max-h-0 py-0 overflow-hidden border-none" : "opacity-100 max-h-12 py-2.5"
        }`} 
        style={fontStyle}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between relative">
          <div className="w-24 hidden md:block" />
          
          <div className="flex-1 flex items-center justify-center gap-2 pr-0 md:pr-16">
            <span className="font-medium text-[9px] sm:text-[10px]">
              ♡ FREE SHIPPING ON ORDERS OVER $150! ♡
            </span>
            <img 
              src={freeShippingImg} 
              alt="" 
              className="h-3.5 w-auto object-contain mix-blend-screen brightness-125" 
            />
          </div>
          
          <Link 
            to="/" 
            className="text-[9px] font-semibold tracking-[0.2em] uppercase border-b border-transparent hover:border-[#FEF4DF] transition-all whitespace-nowrap pt-0.5 hidden md:block"
          >
            WE CAN HELP
          </Link>
        </div>
      </div>

      {/* ── SUB-ROW 1: UTILITY STRIP BAR (Desktop Only) ── */}
      <div className="w-full bg-white border-b border-[#482D1D]/15 py-2 px-4 sm:px-6 lg:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-center items-center gap-6 text-[10px] text-[#482D1D] font-light">
          <button onClick={() => goTo("/order-tracking")} className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer text-[#482D1D]" style={fontStyle}>
            <Truck className="h-3.5 w-3.5" /> Order Tracking
          </button>
          <button onClick={() => goTo("/returns-exchanges")} className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer text-[#482D1D]" style={fontStyle}>
            <RefreshCw className="h-3.5 w-3.5" /> Returns & Exchanges
          </button>
          <button onClick={() => goTo("/my-orders")} className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer text-[#482D1D]" style={fontStyle}>
            <ClipboardList className="h-3.5 w-3.5" /> My Orders
          </button>
          <button onClick={() => goTo("/auth")} className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer text-[#482D1D]" style={fontStyle}>
            <User className="h-3.5 w-3.5" /> My Account
          </button>
          <button onClick={() => goTo("/support")} className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer text-[#482D1D]" style={fontStyle}>
            <HelpCircle className="h-3.5 w-3.5" /> Contact Us
          </button>
        </div>
      </div>

      {/* ── MAIN NAV CONTENT ROW ── */}
      <nav className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 bg-white">
        <div className="flex justify-between items-center w-full gap-4 lg:gap-8">
          
          {/* ── MOBILE STRATEGY ── */}
          <div className="flex items-center justify-between w-full md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#482D1D] flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="flex-shrink-0">
              <img src={logoImg} alt="SEDENA" className="h-10 w-auto object-contain" />
            </Link>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowSearchPopup(!searchQuery)}
                className="p-2 text-[#482D1D] flex items-center justify-center cursor-pointer"
              >
                <Search className="h-5 w-5" />
              </button>
              
              <button onClick={() => goTo("/cart")} className="p-2 text-[#482D1D] relative cursor-pointer">
                <ShoppingBag className="h-4.5 w-4.5" />
                <span className="absolute top-0 right-0 bg-[#482D1D] text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">{count}</span>
              </button>
            </div>
          </div>

          {/* ── DESKTOP VERSION ── */}
          <div className="hidden md:flex justify-between items-center w-full gap-4 lg:gap-8">
            <div className="flex items-center gap-1 relative" ref={desktopMenuRef}>
              {scrolledDown && (
                <div className="overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  <button
                    onClick={() => setDesktopMenuOpen(!desktopMenuOpen)}
                    className="p-2 text-[#482D1D] rounded-full hover:bg-[#482D1D]/5 transition-colors cursor-pointer flex items-center justify-center mr-1"
                  >
                    {desktopMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </button>
                </div>
              )}
              <Link to="/" className="flex-shrink-0">
                <img src={logoImg} alt="SEDENA" className="h-12 w-auto object-contain" />
              </Link>
            </div>

            {/* Center Search Field Desktop */}
            <div className="flex items-center flex-1 max-w-xl mx-auto relative" ref={searchRef}>
              <div className="flex items-center bg-[#F2F3F4] rounded-full px-4 py-2.5 w-full border border-[#482D1D]/10 focus-within:border-[#482D1D]/30 transition-all">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchPopup(true);
                  }}
                  onFocus={() => setShowSearchPopup(true)}
                  placeholder="Search products..."
                  className="bg-transparent text-xs text-[#482D1D] placeholder:text-[#482D1D]/40 outline-none w-full pr-2 font-light"
                  style={fontStyle}
                />
                <Search className="h-4 w-4 text-[#482D1D] flex-shrink-0 cursor-pointer" />
              </div>
            </div>

            {/* Desktop Control Actions */}
            <div className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
              <div className="relative" ref={supportRef}>
                <button onClick={() => setShowSupportPopup(!showSupportPopup)} className="flex items-center gap-2 text-left text-[#482D1D] group cursor-pointer">
                  <div className="p-2 bg-[#F2F3F4] rounded-full border border-[#482D1D]/5">
                    <MessageSquare className="h-4.5 w-4.5 text-[#482D1D]" />
                  </div>
                  <div className="text-[10px] leading-tight">
                    <span className="block text-[#482D1D]/60 font-light" style={fontStyle}>Customer</span>
                    <span className="block font-semibold text-[#482D1D]" style={fontStyle}>Support Hub</span>
                  </div>
                </button>

                {showSupportPopup && (
                  <div className="absolute top-full right-0 mt-3 w-72 bg-white border border-[#482D1D]/10 shadow-xl rounded-xl p-5 z-50 text-left flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200 text-[#482D1D]">
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                      <div className="flex flex-col leading-tight">
                        <span className="text-xs font-bold" style={fontStyle}>WhatsApp:</span>
                        <span className="text-xs opacity-80 font-light" style={fontStyle}>(00) 00000-0000</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 border-t border-[#482D1D]/5 pt-3">
                      <Phone className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                      <div className="flex flex-col leading-tight">
                        <span className="text-xs font-bold" style={fontStyle}>Telephone:</span>
                        <span className="text-xs opacity-80 font-light" style={fontStyle}>(00) 00000-0000</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 border-t border-[#482D1D]/5 pt-3">
                      <Mail className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                      <div className="flex flex-col leading-tight">
                        <span className="text-xs font-bold" style={fontStyle}>E-mail:</span>
                        <span className="text-xs opacity-80 font-light break-all" style={fontStyle}>support@sedena.com</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 border-t border-[#482D1D]/5 pt-3 mb-1">
                      <Clock className="h-4 w-4 text-[#482D1D] mt-0.5 flex-shrink-0" />
                      <div className="flex flex-col leading-tight">
                        <span className="text-xs font-bold" style={fontStyle}>Store Support Hours:</span>
                        <span className="text-xs opacity-80 font-light" style={fontStyle}>From 09:00 to 18:30</span>
                      </div>
                    </div>
                    <button onClick={() => goTo("/order-tracking")} className="w-full bg-[#482D1D] text-[#F2F3F4] text-center py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg hover:opacity-90 transition-colors mt-1 cursor-pointer" style={fontStyle}>Live Chat Assistant</button>
                  </div>
                )}
              </div>

              <div className="relative" ref={userDropdownRef}>
                <button onClick={() => setShowUserDropdown(!showUserDropdown)} className="flex items-center gap-2 text-left text-[#482D1D] group">
                  <div className="p-2 bg-[#F2F3F4] rounded-full border border-[#482D1D]/5">
                    <User className="h-4.5 w-4.5 text-[#482D1D]" />
                  </div>
                  <div className="text-[10px] leading-tight">
                    <span className="block text-[#482D1D]/60 font-light" style={fontStyle}>Hello, Welcome</span>
                    <span className="block font-semibold text-[#482D1D]" style={fontStyle}>Sign In or <span className="underline font-bold">Register</span></span>
                  </div>
                </button>
                {showUserDropdown && (
                  <div className="absolute top-full right-0 mt-3 w-40 bg-white border border-[#482D1D]/15 shadow-xl rounded-xl py-1.5 z-50 text-left flex flex-col animate-in fade-in slide-in-from-top-1.5 duration-150 text-[#482D1D]">
                    <button onClick={() => goTo("/auth")} className="w-full text-left px-4 py-2 text-[10px] hover:bg-[#482D1D]/5 transition-colors font-medium tracking-wide uppercase" style={fontStyle}>Login</button>
                    <button onClick={() => goTo("/auth")} className="w-full text-left px-4 py-2 text-[10px] hover:bg-[#482D1D]/5 transition-colors font-medium tracking-wide uppercase" style={fontStyle}>Register</button>
                  </div>
                )}
              </div>

              <button onClick={openDrawer} className="flex items-center gap-2 text-left text-[#482D1D] group cursor-pointer" aria-label="Open Sidebar Shopping Bag Popup">
                <div className="relative p-2 bg-[#F2F3F4] rounded-full border border-[#482D1D]/5">
                  <ShoppingBag className="h-4.5 w-4.5 text-[#482D1D]" />
                  <span className="absolute -top-1 -right-1 bg-[#482D1D] text-[#F2F3F4] text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">{count}</span>
                </div>
                <div className="text-[10px] leading-tight hidden lg:block">
                  <span className="block font-bold text-[#482D1D]" style={fontStyle}>My Shopping Bag</span>
                  <span className="block text-[#482D1D]/60 font-light" style={fontStyle}>View Checkout</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Global Floating Search Panel Drawer Popup */}
      {showSearchPopup && (
        <div ref={searchRef} className="absolute top-full left-0 right-0 mx-4 mt-2 bg-white border border-[#482D1D]/15 shadow-xl rounded-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200 max-w-xl md:mx-auto">
          <div className="flex md:hidden items-center bg-[#F2F3F4] rounded-full px-4 py-2 w-full mb-3 border border-gray-100">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              placeholder="Search catalog items..."
              className="bg-transparent text-xs text-[#482D1D] outline-none w-full"
              style={fontStyle}
            />
            <X className="h-4 w-4 text-[#482D1D]/50 cursor-pointer" onClick={() => setShowSearchPopup(false)} />
          </div>
          <div className="flex items-center gap-1.5 text-[#482D1D] mb-1.5 text-left">
            <TrendingUp className="h-3.5 w-3.5" />
            <span className="text-[10px] tracking-widest font-bold uppercase" style={fontStyle}>Search Results</span>
          </div>
          <div className="flex flex-col gap-1 max-h-48 overflow-y-auto">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <button key={product.slug} onClick={() => goTo(`/products/${product.slug}`)} className="text-left text-xs text-[#482D1D]/80 hover:text-[#482D1D] py-1.5 border-b border-[#482D1D]/5 font-light" style={fontStyle}>
                  → {product.name}
                </button>
              ))
            ) : (
              <p className="text-xs text-[#482D1D]/50 py-2 text-left" style={fontStyle}>No items found matching criteria.</p>
            )}
          </div>
        </div>
      )}

      {/* ── MOBILE OVERLAY MENU MENU TREE ── */}
      {mobileMenuOpen && (
        <div className="w-full bg-white border-t border-b border-[#482D1D]/15 shadow-xl py-6 md:hidden max-h-[85vh] overflow-y-auto text-[#482D1D] animate-in slide-in-from-top duration-300">
          <div className="px-6 flex flex-col gap-5 text-xs font-semibold uppercase tracking-wider text-left">
            <button onClick={() => goTo("/shop-all")} className="text-left py-1" style={fontStyle}>SHOP ALL</button>
            <div className="flex flex-col gap-2 pt-2 border-t border-[#482D1D]/5">
              <span className="font-bold text-[10px] text-[#482D1D]/60 tracking-widest" style={fontStyle}>BAGS</span>
              <button onClick={() => goTo("/all-bags")} className="text-left pl-2 font-normal text-[#482D1D]/90" style={fontStyle}>All Bags</button>
              <button onClick={() => goTo("/products/anti-theft-crossbody-bag")} className="text-left pl-2 font-normal text-[#482D1D]/90" style={fontStyle}>Small Crossbody Bag</button>
              <button onClick={() => goTo("/products/large-crossbody-bag")} className="text-left pl-2 font-normal text-[#482D1D]/90" style={fontStyle}>Large Crossbody Bag</button>
              <button onClick={() => goTo("/products/laptop-tote-bag")} className="text-left pl-2 font-normal text-[#482D1D]/90" style={fontStyle}>Laptop Tote Bag</button>
            </div>
            <div className="flex flex-col gap-2 pt-2 border-t border-[#482D1D]/5">
              <span className="font-bold text-[10px] text-[#482D1D]/60 tracking-widest" style={fontStyle}>ACCESSORIES</span>
              <button onClick={() => goTo("/all-accessories")} className="text-left pl-2 font-normal text-[#482D1D]/90" style={fontStyle}>All Accessories</button>
              <button onClick={() => goTo("/products/straps")} className="text-left pl-2 font-normal text-[#482D1D]/90" style={fontStyle}>Replacement Straps</button>
              <button onClick={() => goTo("/products/charms")} className="text-left pl-2 font-normal text-[#482D1D]/90" style={fontStyle}>Signature Charms</button>
            </div>
            {/* 🌟 FIXED: Mobile option hooks straight to index anchor redirect mapping */}
            <button onClick={handleGoToBestSellers} className="text-left pt-2 border-t border-[#482D1D]/5" style={fontStyle}>BEST SELLERS</button>
            <button onClick={() => goTo("/coming-soon")} className="text-left" style={fontStyle}>COMING SOON</button>
            
            <div className="flex flex-col gap-2 pt-4 border-t-2 border-[#482D1D]/10">
              <span className="font-bold text-[10px] text-[#482D1D]/60 tracking-widest" style={fontStyle}>MY SEDENA ACCOUNT</span>
              <button onClick={() => goTo("/auth")} className="text-left pl-2 font-medium normal-case flex items-center gap-2" style={fontStyle}>
                <User className="h-4 w-4" /> Sign In / Register
              </button>
              <button onClick={() => goTo("/order-tracking")} className="text-left pl-2 font-light normal-case text-[#482D1D]/60" style={fontStyle}>Track Existing Orders</button>
            </div>
          </div>
        </div>
      )}

      {/* ── HAMBURGER HORIZONTAL DESKTOP MEGA-MENU ── */}
      {desktopMenuOpen && scrolledDown && (
        <div className="w-full bg-white border-t border-b border-[#482D1D]/10 shadow-md py-5 hidden md:block text-[#482D1D] animate-in fade-in slide-in-from-top-2">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-5 gap-0 divide-x divide-[#482D1D]/15 text-[10px] font-normal uppercase tracking-wider">
            <div className="px-6 flex flex-col gap-2"><button onClick={() => goTo("/shop-all")} className="text-left font-bold" style={fontStyle}>SHOP ALL</button></div>
            <div className="px-6 flex flex-col gap-1.5">
              <span className="block mb-1 font-bold" style={fontStyle}>BAGS</span>
              <Link to="/all-bags" style={fontStyle}>All Bags</Link>
              <Link to="/products/anti-theft-crossbody-bag" style={fontStyle}>Small Crossbody</Link>
              <Link to="/products/large-crossbody-bag" style={fontStyle}>Large Crossbody</Link>
              <Link to="/products/laptop-tote-bag" style={fontStyle}>Laptop Tote</Link>
            </div>
            <div className="px-6 flex flex-col gap-1.5">
              <span className="block mb-1 font-bold" style={fontStyle}>ACCESSORIES</span>
              <Link to="/all-accessories" style={fontStyle}>All Accessories</Link>
              <Link to="/products/straps" style={fontStyle}>Replacement Straps</Link>
              <Link to="/products/charms" style={fontStyle}>Signature Charms</Link>
            </div>
            <div className="px-6 flex flex-col gap-2">
              {/* 🌟 FIXED: Hamburger dropdown layout targets homepage anchor link segment context */}
              <button onClick={handleGoToBestSellers} className="text-left font-bold" style={fontStyle}>BEST SELLERS</button>
              <button onClick={() => goTo("/coming-soon")} className="text-left font-bold mt-1" style={fontStyle}>COMING SOON</button>
            </div>
            <div className="px-6 flex flex-col gap-2"><a href="https://amazon.com" target="_blank" rel="noopener noreferrer" className="font-bold block" style={fontStyle}>AMAZON STORE</a></div>
          </div>
        </div>
      )}

      {/* Categories Horizontal Navigation Bar (Desktop Only) */}
      <div className={`hidden xl:block bg-white border-t border-[#482D1D]/10 transition-all duration-300 relative ${
        scrolledDown ? "max-h-0 opacity-0 py-0 border-t-transparent overflow-hidden" : "max-h-10 opacity-100 py-2"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-bold tracking-wider text-[#482D1D]" style={fontStyle}>
          <Link to="/shop-all" className="hover:text-black transition-colors uppercase">SHOP ALL</Link>
          
          {/* ── BAGS MEGAMENU ── */}
          <div className="relative h-full flex items-center group">
            <span className="hover:text-black transition-colors uppercase flex items-center gap-1 cursor-pointer">BAGS <ChevronDown className="h-3 w-3" /></span>
            <div className="fixed top-auto left-0 right-0 w-full bg-white border-b border-[#482D1D]/10 shadow-md py-5 z-[9999] hidden group-hover:flex items-center justify-center gap-0 text-xs font-bold uppercase mt-1 border-t border-[#482D1D]/10 animate-in fade-in duration-100 text-[#482D1D]">
              <Link to="/all-bags" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>ALL SEDENA BAGS</Link>
              <Link to="/products/anti-theft-crossbody-bag" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>Small Crossbody Bag</Link>
              <Link to="/products/large-crossbody-bag" className="px-8 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>Large Crossbody Bag</Link>
              <Link to="/products/laptop-tote-bag" className="px-8 hover:text-black" style={fontStyle}>Laptop Tote Bag</Link>
            </div>
          </div>

          {/* ── ACCESSORIES MEGAMENU ── */}
          <div className="relative h-full flex items-center group">
            <span className="hover:text-black transition-colors uppercase flex items-center gap-1 cursor-pointer">ACCESSORIES <ChevronDown className="h-3 w-3" /></span>
            <div className="fixed top-auto left-0 right-0 w-full bg-white border-b border-[#482D1D]/10 shadow-md py-5 z-[9999] hidden group-hover:flex items-center justify-center gap-0 text-xs font-bold uppercase mt-1 border-t border-[#482D1D]/10 animate-in fade-in duration-100 text-[#482D1D]">
              <Link to="/all-accessories" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>ALL ACCESSORIES</Link>
              <Link to="/products/straps" className="px-6 border-r border-[#482D1D]/15 hover:text-black" style={fontStyle}>Sedena Bag Straps</Link>
              <Link to="/products/charms" className="px-8 hover:text-black" style={fontStyle}>Signature Tote Charms</Link>
            </div>
          </div>

          {/* 🌟 FIXED: Main Desktop Horizontal Strip targets the home scrolling method node wrapper */}
          <button onClick={handleGoToBestSellers} className="hover:text-black transition-colors uppercase font-bold text-xs tracking-wider cursor-pointer" style={fontStyle}>BEST SELLERS</button>
          <Link to="/coming-soon" className="hover:text-black transition-colors uppercase">COMING SOON</Link>
        </div>
      </div>
    </header>
  );
}