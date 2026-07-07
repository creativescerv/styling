import { Link } from "react-router";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif", fontWeight: 400 };

export function CartPage() {
  const { items, removeItem, updateQty, total, count } = useCart();

  return (
    /* 🌟 FIXED: Alterado de bg-background para bg-white (#FFFFFF) */
    <main className="bg-white min-h-screen pt-28 md:pt-60 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[10px] tracking-widest text-[#7B4F2E] uppercase mb-8" style={fontStyle}>
          <Link to="/" className="hover:text-[#482D1D] transition-colors flex items-center gap-1">
            <ArrowLeft className="h-3 w-3" /> Continue Shopping
          </Link>
        </div>

        <h1 className="text-3xl sm:text-4xl text-[#2e1a0e] mb-2" style={fontStyle}>Your Cart</h1>
        {count > 0 && (
          <p className="text-xs text-[#7B4F2E] mb-10 tracking-wider" style={fontStyle}>{count} item{count !== 1 ? "s" : ""}</p>
        )}

        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 gap-6 text-center">
            <div className="w-20 h-20 rounded-full bg-[#482D1D]/10 flex items-center justify-center">
              <ShoppingBag className="h-9 w-9 text-[#482D1D]/40" />
            </div>
            <div>
              <p className="text-lg text-[#482D1D] mb-2" style={fontStyle}>Your cart is empty.</p>
              <p className="text-sm text-[#7B4F2E]" style={fontStyle}>Add your favorite items to your cart!</p>
            </div>
            <Link
              to="/products/anti-theft-crossbody-bag"
              className="mt-2 px-10 py-3.5 bg-[#482D1D] text-white text-[10px] tracking-[0.25em] uppercase hover:bg-[#2e1a0e] transition-colors"
              style={fontStyle}
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 items-start">

            {/* Items table */}
            <div className="lg:col-span-2">
              {/* Column headers — desktop */}
              <div className="hidden md:grid grid-cols-[1fr_auto_auto] gap-6 pb-3 border-b border-[#482D1D]/10 text-[10px] tracking-widest text-[#7B4F2E] uppercase" style={fontStyle}>
                <span>Product</span>
                <span className="w-28 text-center">Quantity</span>
                <span className="w-20 text-right">Total</span>
              </div>

              <ul className="flex flex-col divide-y divide-[#482D1D]/10">
                {items.map((item) => (
                  <li key={`${item.slug}-${item.color}`} className="py-6 flex flex-col md:grid md:grid-cols-[1fr_auto_auto] md:gap-6 md:items-center gap-4">

                    {/* Product info */}
                    <div className="flex gap-5">
                      <div className="w-24 h-24 flex-shrink-0 bg-[#FAFAFA] flex items-center justify-center border border-gray-100">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply p-2" />
                        ) : (
                          <ShoppingBag className="h-8 w-8 text-[#482D1D]/30" />
                        )}
                      </div>
                      <div className="flex flex-col gap-1 justify-center">
                        <Link to={`/products/${item.slug}`} className="text-xs text-[#2e1a0e] tracking-wider uppercase hover:text-[#482D1D] transition-colors" style={fontStyle}>
                          {item.name}
                        </Link>
                        <p className="text-[10px] text-[#7B4F2E]" style={fontStyle}>{item.color}</p>
                        <p className="text-sm text-[#482D1D] mt-1" style={fontStyle}>${item.price.toFixed(2)}</p>
                        <button
                          onClick={() => removeItem(item.slug, item.color)}
                          className="flex items-center gap-1 text-[9px] tracking-widest text-[#7B4F2E]/60 hover:text-[#482D1D] transition-colors uppercase mt-1 self-start"
                          style={fontStyle}
                        >
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center border border-[#482D1D]/20 w-28 bg-white">
                      <button
                        onClick={() => updateQty(item.slug, item.color, item.qty - 1)}
                        className="w-9 h-9 flex items-center justify-center text-[#482D1D] hover:bg-[#482D1D]/10 transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="flex-1 text-center text-sm text-[#482D1D]" style={fontStyle}>{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.slug, item.color, item.qty + 1)}
                        className="w-9 h-9 flex items-center justify-center text-[#482D1D] hover:bg-[#482D1D]/10 transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Line total */}
                    <p className="text-sm text-[#482D1D] w-20 text-right" style={fontStyle}>
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Order summary sidebar */}
            <div className="lg:col-span-1">
              {/* 🌟 FIXED: Trocado bg-[#FFE5D4]/30 por bg-white com borda fina */}
              <div className="bg-white border border-gray-200 p-6 flex flex-col gap-4 sticky top-32">
                <h2 className="text-sm tracking-[0.2em] text-[#2e1a0e] uppercase border-b border-[#482D1D]/10 pb-4" style={fontStyle}>
                  Order Summary
                </h2>

                <div className="flex justify-between text-xs text-[#7B4F2E]" style={fontStyle}>
                  <span>Subtotal ({count} item{count !== 1 ? "s" : ""})</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#7B4F2E]" style={fontStyle}>
                  <span>Shipping</span>
                  <span className="text-[#482D1D]">Free</span>
                </div>

                <div className="border-t border-[#482D1D]/10 pt-4 flex justify-between" style={fontStyle}>
                  <span className="text-sm text-[#2e1a0e] tracking-wider uppercase">Total</span>
                  <span className="text-lg text-[#482D1D]">${total.toFixed(2)}</span>
                </div>

                <Link
                  to="/checkout"
                  className="w-full py-4 bg-[#482D1D] text-white text-[11px] tracking-[0.25em] uppercase hover:opacity-95 text-center transition-opacity mt-2 block"
                  style={fontStyle}
                >
                  Proceed to Checkout
                </Link>

                <a
                  href="https://amazon.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 border border-[#482D1D]/30 text-[#482D1D] text-[10px] tracking-[0.25em] uppercase text-center hover:border-[#482D1D] transition-colors"
                  style={fontStyle}
                >
                  Buy on Amazon
                </a>

                <p className="text-[9px] text-[#7B4F2E]/60 text-center tracking-wider" style={fontStyle}>
                  Free shipping · 30-day returns · Secure checkout
                </p>

                {/* Promo code */}
                <div className="border-t border-[#482D1D]/10 pt-4">
                  <p className="text-[10px] tracking-widest text-[#7B4F2E] uppercase mb-2" style={fontStyle}>Promo Code</p>
                  <div className="flex gap-0">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 border border-[#482D1D]/20 bg-transparent px-3 py-2 text-xs text-[#482D1D] outline-none focus:border-[#482D1D]/50 placeholder:text-[#7B4F2E]/50"
                      style={fontStyle}
                    />
                    <button
                      className="bg-[#482D1D] text-white px-4 py-2 text-[9px] tracking-widest uppercase hover:bg-[#2e1a0e] transition-colors flex-shrink-0"
                      style={fontStyle}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}