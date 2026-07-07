import { X, Minus, Plus, Trash2, ShoppingBag, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

export function CartDrawer() {
  const navigate = useNavigate();
  const { items, drawerOpen, closeDrawer, removeItem, updateQty, total, count } = useCart();

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" style={fontStyle}>
      {/* Backdrop de Fundo Escurecido */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" 
        onClick={closeDrawer}
      />

      <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
        {/* Painel Lateral Branco do Carrinho */}
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full text-[#482D1D]">
          
          {/* TOPO: Título e Botão Fechar */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4.5 w-4.5 text-[#482D1D]" />
              <h2 className="text-sm font-semibold tracking-[0.15em] uppercase">Your Bag ({count})</h2>
            </div>
            <button 
              onClick={closeDrawer} 
              className="p-1 hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* MEIO: Listagem Nativa de Itens */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-gray-100 scrollbar-none">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-20">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100">
                  <ShoppingBag className="h-6 w-6 text-gray-300" />
                </div>
                <p className="text-xs text-gray-400 tracking-wide uppercase font-medium">Your shopping bag is empty</p>
                <button 
                  onClick={closeDrawer}
                  className="text-[10px] tracking-widest font-bold border-b-2 border-[#482D1D] pb-0.5 text-[#482D1D] uppercase hover:opacity-80"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={`${item.slug}-${item.color}`} className="py-5 flex gap-4 items-center">
                  {/* Foto do Item */}
                  <div className="w-20 h-20 bg-[#FAFAFA] border border-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden rounded-md">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1 mix-blend-multiply" />
                  </div>

                  {/* Informações */}
                  <div className="flex-1 min-w-0 flex flex-col text-left">
                    <h3 className="text-xs font-semibold uppercase tracking-wide truncate text-gray-900">{item.name}</h3>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-light mt-0.5">{item.color}</span>
                    <span className="text-xs font-medium mt-1">${item.price.toFixed(2)}</span>

                    {/* Controles de Quantidade */}
                    <div className="flex items-center border border-gray-200 mt-2.5 w-24 bg-white h-7">
                      <button 
                        onClick={() => updateQty(item.slug, item.color, item.qty - 1)}
                        className="w-7 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                      >
                        <Minus className="h-2.5 w-2.5" />
                      </button>
                      <span className="flex-1 text-center text-xs font-medium">{item.qty}</span>
                      <button 
                        onClick={() => updateQty(item.slug, item.color, item.qty + 1)}
                        className="w-7 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                      >
                        <Plus className="h-2.5 w-2.5" />
                      </button>
                    </div>
                  </div>

                  {/* Preço de Linha e Exclusão */}
                  <div className="flex flex-col items-end justify-between h-20 py-1">
                    <button 
                      onClick={() => removeItem(item.slug, item.color)}
                      className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer p-0.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-xs font-bold text-gray-900">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* BASE: Totais e Call to Actions (Apenas visível se houver itens) */}
          {items.length > 0 && (
            <div className="px-6 py-6 border-t border-gray-100 bg-gray-50/50 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs tracking-wide">
                <span className="text-gray-500 uppercase font-medium">Subtotal</span>
                <span className="text-sm font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>
              
              <div className="text-[10px] text-gray-400 text-left leading-normal font-light">
                Shipping, taxes, and promotional codes will be added directly inside your checkout stage.
              </div>

              <div className="flex flex-col gap-2 mt-1">
                <button
                  onClick={() => {
                    closeDrawer();
                    navigate("/checkout");
                  }}
                  className="w-full bg-[#482D1D] text-white text-center py-3.5 text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-[#3d2518] transition-colors cursor-pointer rounded-none"
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => {
                    closeDrawer();
                    navigate("/cart");
                  }}
                  className="w-full border border-gray-300 bg-white text-[#482D1D] text-center py-3 text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-gray-50 transition-all cursor-pointer rounded-none"
                >
                  View Full Cart
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[9px] text-gray-400 tracking-wide font-light mt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-green-700" /> Secure SSL Checked Pipeline
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}