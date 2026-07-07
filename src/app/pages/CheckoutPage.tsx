import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { CreditCard, ShoppingBag, ArrowLeft, ShieldCheck, HelpCircle } from "lucide-react";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, totalPrice } = useCart(); 

  // Form states
  const [email, setEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("credit_card");

  // Fallback items if the dynamic global cart context hook returns empty values
  const displayItems = cartItems?.length > 0 ? cartItems : [
    {
      name: "Anti-Theft Crossbody Bag",
      price: 58.00,
      quantity: 1,
      image: "/src/images/sb1.png"
    }
  ];
  
  const subtotal = totalPrice > 0 ? totalPrice : 58.00;
  const shippingCost = 0.00; 
  const total = subtotal + shippingCost;

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Order processed successfully!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white text-[#482D1D]" style={fontStyle}>
      {/* Two-Column Split Layout Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        
        {/* LEFT COLUMN: Delivery Information & Payment Gateways (7 Columns Spanning) */}
        <div className="lg:col-span-7 px-4 sm:px-8 lg:px-16 py-12 lg:py-20 bg-white border-r border-gray-100">
          <div className="max-w-xl ml-auto w-full space-y-10">
            
            {/* Header / Brand Title */}
            <div className="flex items-center justify-between pb-6 border-b border-gray-100">
              <Link to="/" className="text-2xl font-normal tracking-widest uppercase text-[#482D1D]">
                SEDENA
              </Link>
              <Link to="/cart" className="text-xs text-gray-400 hover:text-[#482D1D] flex items-center gap-1 transition-colors">
                <ArrowLeft className="h-3 w-3" /> Back to cart
              </Link>
            </div>

            <form onSubmit={handleSubmitCheckout} className="space-y-8">
              
              {/* Block 1: Contact Information */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-medium tracking-wide">Contact</h2>
                  <Link to="/auth" className="text-xs text-gray-400 hover:underline">Log in</Link>
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    /* 🌟 FIXED: Removido bg-[#FFF3EB]/40 por bg-white Puro */
                    className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all placeholder:text-gray-400"
                  />
                  <label className="flex items-center gap-2.5 mt-3 text-xs text-gray-500 cursor-pointer select-none">
                    <input type="checkbox" className="accent-[#482D1D] h-4 w-4 rounded" />
                    <span>Email me with news and offers</span>
                  </label>
                </div>
              </div>

              {/* Block 2: Shipping / Delivery Details */}
              <div className="space-y-4">
                <h2 className="text-base font-medium tracking-wide">Delivery</h2>
                
                {/* 🌟 FIXED: Inputs abaixo migrados de bg-[#FFF3EB]/40 para bg-white Puro */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="First name"
                    className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                    value={shippingAddress.firstName}
                    onChange={(e) => setShippingAddress({...shippingAddress, firstName: e.target.value})}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last name"
                    className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                    value={shippingAddress.lastName}
                    onChange={(e) => setShippingAddress({...shippingAddress, lastName: e.target.value})}
                  />
                </div>

                <input
                  type="text"
                  required
                  placeholder="Address (Street, Number, Neighborhood)"
                  className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                  value={shippingAddress.address}
                  onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                />

                <input
                  type="text"
                  placeholder="Apartment, suite, unit, etc. (Optional)"
                  className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                  value={shippingAddress.apartment}
                  onChange={(e) => setShippingAddress({...shippingAddress, apartment: e.target.value})}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="City"
                    className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                  />
                  <input
                    type="text"
                    required
                    placeholder="State / Province"
                    className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                    value={shippingAddress.state}
                    onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                  />
                  <input
                    type="text"
                    required
                    placeholder="ZIP / Postal code"
                    className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                    value={shippingAddress.zipCode}
                    onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
                  />
                </div>

                <input
                  type="tel"
                  required
                  placeholder="Phone number"
                  className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
                  value={shippingAddress.phone}
                  onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})}
                />
              </div>

              {/* Block 3: Payment Options Methods */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-base font-medium tracking-wide">Payment</h2>
                  <p className="text-[11px] text-gray-400 font-light">All transactions are secure and fully encrypted.</p>
                </div>

                {/* 🌟 FIXED: Alterado bg-[#FFF3EB]/10 por bg-white */}
                <div className="border border-[#482D1D]/15 rounded-2xl overflow-hidden bg-white">
                  {/* Credit Card Tier Choice selection */}
                  {/* 🌟 FIXED: Modificado bg-[#FFEBDD]/30 por um fundo cinza de marcação minimalista bg-gray-50/50 */}
                  <div className={`p-4 border-b border-gray-100 flex flex-col gap-4 ${paymentMethod === "credit_card" ? "bg-gray-50/50" : ""}`}>
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3 text-xs font-medium">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "credit_card"}
                          onChange={() => setPaymentMethod("credit_card")}
                          className="accent-[#482D1D] h-4 w-4"
                        />
                        <span>Credit Card</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 text-[10px]">
                        <CreditCard className="h-4 w-4 text-[#482D1D]/70" />
                      </div>
                    </label>

                    {paymentMethod === "credit_card" && (
                      <div className="space-y-3 pt-2 animate-in fade-in duration-200">
                        <input
                          type="text"
                          required
                          placeholder="Card number"
                          className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="Expiration date (MM / YY)"
                            className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Security code (CVC)"
                            className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30"
                          />
                        </div>
                        <input
                          type="text"
                          required
                          placeholder="Name on card"
                          className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-[#482D1D]/30"
                        />
                      </div>
                    )}
                  </div>

                  {/* Alternative Gateway Methods */}
                  <div className={`p-4 flex items-center justify-between cursor-pointer ${paymentMethod === "alternative" ? "bg-gray-50/50" : ""}`}>
                    <label className="flex items-center gap-3 text-xs font-medium w-full cursor-pointer">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "alternative"}
                        onChange={() => setPaymentMethod("alternative")}
                        className="accent-[#482D1D] h-4 w-4"
                      />
                      <span>Alternative Payments (Bank Transfer / Wire)</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Submission CTA Action Button */}
              <button
                type="submit"
                className="w-full bg-[#482D1D] text-white text-xs uppercase tracking-[0.2em] font-medium py-4 rounded-xl hover:opacity-95 transition-opacity cursor-pointer"
              >
                Pay Now · ${total.toFixed(2)}
              </button>
            </form>

            {/* Privacy Policies Links */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-8 border-t border-gray-100 text-[10px] text-gray-400 font-light">
              <span className="hover:underline cursor-pointer">Refund policy</span>
              <span className="hover:underline cursor-pointer">Shipping policy</span>
              <span className="hover:underline cursor-pointer">Terms of service</span>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Cart Summary Details Pane (5 Columns Spanning) */}
        {/* 🌟 FIXED: Trocado bg-[#FFF3EB]/40 por bg-white Puro, adicionando border-l para separação no desktop */}
        <div className="lg:col-span-5 px-4 sm:px-8 lg:px-12 py-12 lg:py-20 bg-white lg:border-l border-gray-100">
          <div className="max-w-md mr-auto w-full space-y-8">
            
            <h3 className="text-sm font-semibold tracking-wider uppercase pb-2 border-b border-[#482D1D]/10 flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" /> Order Summary
            </h3>

            {/* List Array Map Wrapper */}
            <div className="divide-y divide-[#482D1D]/5 max-h-[40vh] overflow-y-auto pr-2">
              {displayItems.map((item, index) => (
                <div key={index} className="flex items-center gap-4 py-4 first:pt-0">
                  {/* 🌟 FIXED: Modificado bg-[#FFEBDD]/40 por bg-[#FAFAFA] */}
                  <div className="relative h-16 w-16 bg-[#FAFAFA] border border-gray-100 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                    <span className="absolute -top-1.5 -right-1.5 bg-[#482D1D] text-white text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-medium text-[#482D1D] truncate">{item.name}</h4>
                    <p className="text-[10px] text-gray-400 font-light">Cruelty-free Vegan Leather</p>
                  </div>
                  <div className="text-xs font-semibold text-[#482D1D]">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Voucher Discount code fields */}
            <div className="flex gap-2 pt-4 border-t border-[#482D1D]/5">
              <input
                type="text"
                placeholder="Discount code or gift card"
                className="w-full bg-white border border-[#482D1D]/10 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30 transition-all"
              />
              <button type="button" className="bg-[#482D1D]/5 text-[#482D1D] hover:bg-[#482D1D]/10 text-xs px-5 py-2.5 rounded-xl transition-colors font-medium cursor-pointer">
                Apply
              </button>
            </div>

            {/* Subtotal metrics computation */}
            <div className="space-y-3 pt-4 border-t border-[#482D1D]/5 text-xs">
              <div className="flex items-center justify-between font-light">
                <span className="text-gray-500">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between font-light">
                <span className="text-gray-500 flex items-center gap-1">
                  Shipping <HelpCircle className="h-3.5 w-3.5 text-gray-400 cursor-pointer" />
                </span>
                <span className="text-green-700 font-medium">Free</span>
              </div>
              <div className="flex items-center justify-between font-light">
                <span className="text-gray-500">Estimated taxes</span>
                <span>$0.00</span>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-[#482D1D]/10 text-sm font-semibold">
                <span>Total</span>
                <div className="text-base text-xl">USD ${(total).toFixed(2)}</div>
              </div>
            </div>

            {/* Trust Badging */}
            <div className="pt-6 flex items-center gap-2 text-[10px] text-gray-400 font-light justify-center">
              <ShieldCheck className="h-4 w-4 text-green-700" />
              <span>100% Secure SSL encrypted ecosystem</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}