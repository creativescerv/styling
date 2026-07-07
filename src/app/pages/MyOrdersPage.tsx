import { useState } from "react";
import { ClipboardList, ExternalLink, Package, ShieldCheck, Truck, CheckCircle2, Search, ArrowRight } from "lucide-react";
import { Link } from "react-router";

// Importações estáticas simuladas das variantes dos seus produtos
import LP_Hero_Burgundy from "../../images/LP_Hero_Burgundy.jpg";
import BB_Hero_Black from "../../images/BB_Hero_Black.jpg";
import SB_Hero_Brown from "../../images/SB_Hero_Brown.jpg";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

// Mock de dados simulando o banco de dados de pedidos reais do usuário
const MOCK_ORDERS = [
  {
    id: "SED-98241-US",
    date: "June 24, 2026",
    status: "Delivered",
    statusColor: "text-green-700 bg-green-50 border-green-200",
    total: "$130.90",
    trackingNumber: "TRK0084319245",
    estimatedDelivery: "Delivered on June 28, 2026",
    items: [
      { name: "Small Crossbody Bag - Brown", price: "$58.00", qty: 1, image: SB_Hero_Brown, slug: "anti-theft-crossbody-bag" },
      { name: "Laptop Tote Bag - Burgundy", price: "$72.90", qty: 1, image: LP_Hero_Burgundy, slug: "laptop-tote-bag" }
    ]
  },
  {
    id: "SED-95104-US",
    date: "May 12, 2026",
    status: "In Transit",
    statusColor: "text-amber-700 bg-amber-50 border-amber-200",
    total: "$64.90",
    trackingNumber: "TRK0051124982",
    estimatedDelivery: "Estimated Arrival: July 05, 2026",
    items: [
      { name: "Large Crossbody Bag - Black", price: "$64.90", qty: 1, image: BB_Hero_Black, slug: "large-crossbody-bag" }
    ]
  }
];

export function MyOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filtro funcional para buscar pedidos por ID ou nome do produto
  const filteredOrders = MOCK_ORDERS.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="bg-[#FFFFFF] min-h-screen pt-44 md:pt-60 pb-24 text-[#482D1D]" style={fontStyle}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Panel */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-[10px] tracking-[0.35em] text-[#7B4F2E] uppercase font-bold">
            Customer Dashboard
          </p>
          <h1 className="text-3xl sm:text-4xl font-light tracking-wide text-gray-900 uppercase">
            Track My Orders
          </h1>
          <div className="h-px w-12 bg-[#482D1D]/30 mx-auto my-1" />
          <p className="text-xs text-[#7B4F2E]/80 leading-relaxed font-light">
            Check the processing lifecycle status of your premium purchases, map real-time logistics payloads, or download formal invoice transcripts.
          </p>
        </div>

        {/* Action Controls & Search Input Matrix */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#FEF4DF]/40 border border-[#482D1D]/10 rounded-2xl p-4">
          <div className="relative w-full sm:max-w-md flex items-center bg-[#FEF4DF] border border-[#482D1D]/20 focus-within:border-[#482D1D]/50 rounded-full px-4 py-2 transition-all">
            <input 
              type="text"
              placeholder="Search by order ID or product name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs text-[#482D1D] placeholder:text-[#482D1D]/40 outline-none w-full pr-2 font-light"
            />
            <Search className="h-4 w-4 text-[#482D1D]/60 flex-shrink-0" />
          </div>
          <div className="text-xs text-[#7B4F2E] font-light flex-shrink-0">
            Showing <span className="font-semibold">{filteredOrders.length}</span> orders
          </div>
        </div>

        {/* Orders Listing Wrapper */}
        <div className="space-y-8">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div 
                key={order.id} 
                className="bg-[#FEF4DF] border border-[#482D1D]/10 rounded-2xl shadow-sm overflow-hidden flex flex-col transition-all hover:border-[#482D1D]/20"
              >
                
                {/* Top Descriptive Metadata Row Bar */}
                <div className="bg-[#482D1D]/5 border-b border-[#482D1D]/10 px-6 py-4 flex flex-wrap justify-between items-center gap-y-3 gap-x-6 text-xs select-none">
                  <div className="flex gap-6">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] uppercase text-[#7B4F2E]/60 tracking-wider">Date Placed</span>
                      <span className="font-medium text-gray-900">{order.date}</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] uppercase text-[#7B4F2E]/60 tracking-wider">Total Payload</span>
                      <span className="font-bold text-[#482D1D]">{order.total}</span>
                    </div>
                    <div className="flex flex-col gap-0.5 hidden sm:flex">
                      <span className="text-[10px] uppercase text-[#7B4F2E]/60 tracking-wider">Order Reference ID</span>
                      <span className="font-mono text-gray-900">{order.id}</span>
                    </div>
                  </div>

                  {/* Operational Status Tag Badge */}
                  <div className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border ${order.statusColor} flex items-center gap-1`}>
                    {order.status === "Delivered" ? <CheckCircle2 className="h-3 w-3" /> : <Package className="h-3 w-3" />}
                    {order.status}
                  </div>
                </div>

                {/* Main Section Content Stage Body */}
                <div className="p-6 flex flex-col gap-6 flex-1">
                  
                  {/* Internal Products List Array Mapping */}
                  <div className="divide-y divide-[#482D1D]/5 flex flex-col">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex gap-4 py-4 first:pt-0 last:pb-0 items-center justify-between">
                        <div className="flex gap-4 items-center">
                          <div className="h-20 w-16 bg-white border border-[#482D1D]/10 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex flex-col">
                            <Link to={`/products/${item.slug}`} className="text-sm font-semibold text-gray-900 hover:text-[#482D1D] uppercase transition-colors hover:underline tracking-wide">
                              {item.name}
                            </Link>
                            <span className="text-xs text-[#7B4F2E]/80 font-light mt-0.5">Quantity Payload: {item.qty}</span>
                          </div>
                        </div>
                        <div className="text-sm font-bold text-gray-900 flex-shrink-0">
                          {item.price}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Logistics Tracking Stage Footer Tray */}
                  <div className="border-t border-[#482D1D]/10 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs select-none bg-[#FEF4DF]/50 p-4 rounded-xl border border-[#482D1D]/5">
                    <div className="flex items-center gap-2.5">
                      <Truck className="h-4 w-4 text-[#482D1D] flex-shrink-0" />
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase text-[#7B4F2E]/60 tracking-wider">Logistics Identifier: <span className="font-mono text-gray-900 font-medium">{order.trackingNumber}</span></span>
                        <span className="font-medium text-gray-900 mt-0.5">{order.estimatedDelivery}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => window.open(`https://www.fedex.com/apps/fedextrack/?tracknumbers=${order.trackingNumber}`, '_blank')}
                      className="px-4 py-1.5 border border-[#482D1D] text-[10px] uppercase tracking-widest font-semibold bg-white text-[#482D1D] hover:bg-[#482D1D] hover:text-white transition-all duration-300 rounded-lg flex items-center gap-1 cursor-pointer w-full sm:w-auto justify-center"
                    >
                      Track Package <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>

                </div>

              </div>
            ))
          ) : (
            /* Blank Slate Feedback Stage */
            <div className="text-center py-16 bg-[#FEF4DF] border border-dashed border-[#482D1D]/20 rounded-2xl flex flex-col items-center justify-center p-6 select-none">
              <ClipboardList className="h-10 w-10 text-[#482D1D]/40 mb-3" />
              <h3 className="text-md font-semibold text-gray-900 uppercase tracking-wide">No Active Orders Found</h3>
              <p className="text-xs text-[#7B4F2E]/70 font-light max-w-xs mt-1 leading-relaxed">
                We couldn't find any orders matching your criteria. Try adjusting your filter terms or explore our catalogue.
              </p>
              <Link to="/all-bags" className="mt-5 px-5 py-2 bg-black text-white text-[10px] uppercase font-bold tracking-widest rounded-lg hover:bg-black/90 transition-colors flex items-center gap-1">
                Explore All Bags <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}