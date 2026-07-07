import React, { useState } from 'react';
import { CharacterModel } from '../components/figma/CharacterModel';

interface AccessoryItem {
  id: string;
  name: string;
  icon: string;
}

export function CharacterCreator() {
  const [selectedAccessory, setSelectedAccessory] = useState<string>('acc-1');

  const accessoriesList: AccessoryItem[] = [
    { id: 'acc-1', name: 'Small Crossbody Bag', icon: '👜' },
    { id: 'acc-2', name: 'Large Crossbody Bag', icon: '💼' },
    { id: 'acc-3', name: 'Laptop Tote Bag', icon: '🛍️' },
    { id: 'acc-4', name: 'Premium Straps', icon: '🎗️' },
    { id: 'acc-5', name: 'Custom Charms', icon: '✨' },
  ];

  return (
    /* BACKGROUND: Soft Cream, White, and Balanced Light Brown Tones */
    <div className="h-screen w-full overflow-hidden bg-gradient-to-br from-[#FFF3EB] via-white to-[#EEDCD0] font-sans text-[#482D1D] antialiased flex items-center justify-center p-6 select-none">
      <div className="relative w-full h-full max-w-7xl flex gap-6">
        
        {/* LEFT SECTION: Character Viewport & Sliders */}
        <div className="relative flex-1 flex items-center justify-center">
          <div className="absolute left-4 bg-[#482D1D]/10 backdrop-blur-md border border-[#482D1D]/20 rounded-full px-3 py-6 flex flex-col gap-6 items-center shadow-md z-20">
            <div className="flex flex-col items-center gap-1">
              <span className="text-[#482D1D] text-[10px] font-bold">↕</span>
              <input type="range" min="1" max="100" defaultValue="50" className="h-24 accent-[#482D1D] cursor-pointer" style={{ appearance: 'slider-vertical' }} />
            </div>
            <div className="w-4 h-px bg-[#482D1D]/30" />
            <div className="flex flex-col items-center gap-1">
              <span className="text-[#482D1D] text-[10px] font-bold">↔</span>
              <input type="range" min="1" max="100" defaultValue="40" className="h-24 accent-[#482D1D] cursor-pointer" style={{ appearance: 'slider-vertical' }} />
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center h-full w-full">
            {/* Real-time responsive layout mount pass-down state */}
            <div className="mt-16 h-4/5 max-h-[600px] aspect-[3/4] bg-white/40 backdrop-blur-sm rounded-3xl border border-[#482D1D]/10 shadow-xl overflow-hidden relative">
              <CharacterModel selectedTop={selectedAccessory} />
            </div>

            <div className="absolute bottom-4 flex gap-4 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-[#482D1D]/10 text-[#482D1D] text-sm shadow-md z-20">
              <button className="hover:scale-110 transition">↺</button>
              <span className="opacity-40">|</span>
              <button className="hover:scale-110 transition">↻</button>
            </div>
          </div>
        </div>

        {/* CENTER SECTION: Radial Menu */}
        <div className="flex items-center justify-center z-10 -mr-16">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute inset-0 border-r-[24px] border-y-[24px] border-l-transparent border-[#482D1D]/10 rounded-full rotate-45" />
            <button className="absolute top-0 right-12 w-10 h-10 bg-white hover:bg-[#FFF3EB] text-[#482D1D] rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 border border-[#482D1D]/5">👜</button>
            <button className="absolute top-6 right-2 w-10 h-10 bg-white hover:bg-[#FFF3EB] text-[#482D1D] rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 border border-[#482D1D]/5">💼</button>
            <button className="absolute right-0 w-10 h-10 bg-[#482D1D] text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white transition-all scale-110">🛍️</button>
            <button className="absolute bottom-6 right-2 w-10 h-10 bg-white hover:bg-[#FFF3EB] text-[#482D1D] rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 border border-[#482D1D]/5">🎗️</button>
            <button className="absolute bottom-0 right-12 w-10 h-10 bg-white hover:bg-[#FFF3EB] text-[#482D1D] rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105 border border-[#482D1D]/5">✨</button>
          </div>
        </div>

        {/* RIGHT SECTION: Customization Grid */}
        <div className="w-80 h-full bg-white/95 rounded-2xl shadow-xl border border-[#482D1D]/10 flex flex-col overflow-hidden">
          <div className="bg-[#FFF3EB]/60 border-b border-[#482D1D]/10 p-3 grid grid-cols-6 gap-1 text-center text-[#7B4F2E] text-sm">
            <button className="hover:text-[#482D1D] transition">☀️</button>
            <button className="hover:text-[#482D1D] transition">👜</button>
            <button className="hover:text-[#482D1D] transition">💼</button>
            <button className="text-[#482D1D] font-bold border-b-2 border-[#482D1D] pb-1">🛍️</button>
            <button className="hover:text-[#482D1D] transition">🎗️</button>
            <button className="hover:text-[#482D1D] transition">✨</button>
          </div>

          <div className="px-4 py-2 bg-[#482D1D]/5 flex justify-between items-center border-b border-[#482D1D]/10">
            <span className="text-xs font-bold tracking-wider text-[#482D1D] uppercase">Bags & Accessories</span>
            <span className="text-[10px] bg-white px-2 py-0.5 rounded-full text-[#7B4F2E] border border-[#482D1D]/10">Collections ✕</span>
          </div>

          <div className="flex-1 overflow-y-auto p-3 grid grid-cols-2 gap-3 max-h-[calc(100vh-140px)]">
            {accessoriesList.map((item) => {
              const isSelected = selectedAccessory === item.id;
              return (
                <div 
                  key={item.id}
                  onClick={() => setSelectedAccessory(item.id)}
                  className={`relative aspect-[3/4] bg-white rounded-xl p-1 shadow-sm border-2 cursor-pointer transition-all overflow-hidden ${
                    isSelected ? 'border-[#482D1D] scale-[0.98]' : 'border-transparent hover:border-[#7B4F2E]'
                  }`}
                >
                  <div className={`w-full h-full rounded-lg flex flex-col items-center justify-center text-center p-2 relative ${
                    isSelected ? 'bg-[#FFF3EB]/40' : 'bg-slate-50/60'
                  }`}>
                    {isSelected && (
                      <span className="absolute top-1 left-1 bg-[#482D1D] text-[8px] text-white px-1 py-0.5 rounded font-bold uppercase tracking-wider">
                        Equipped
                      </span>
                    )}
                    <span className="text-4xl mb-1">{item.icon}</span>
                    <span className="text-[10px] font-semibold text-[#7B4F2E] line-clamp-2">{item.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}