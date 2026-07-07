import React from 'react';

interface CharacterModelProps {
  selectedTop?: string;
}

export function CharacterModel({ selectedTop = 'top-1' }: CharacterModelProps) {
  // Mapping the active selection states to transparent visual layer graphics
  const layerImages: Record<string, string> = {
    'top-1': 'https://cdna.artstation.com/p/assets/images/images/020/789/678/large/daniel-spagnol-pose-01.jpg?1569187463', // Placeholder style layer
    'top-2': 'https://cdna.artstation.com/p/assets/images/images/020/789/678/large/daniel-spagnol-pose-01.jpg?1569187463',
    'top-3': 'https://cdna.artstation.com/p/assets/images/images/020/789/678/large/daniel-spagnol-pose-01.jpg?1569187463',
    'top-4': 'https://cdna.artstation.com/p/assets/images/images/020/789/678/large/daniel-spagnol-pose-01.jpg?1569187463',
    'top-5': 'https://cdna.artstation.com/p/assets/images/images/020/789/678/large/daniel-spagnol-pose-01.jpg?1569187463',
    'top-6': 'https://cdna.artstation.com/p/assets/images/images/020/789/678/large/daniel-spagnol-pose-01.jpg?1569187463',
  };

  return (
    <div className="w-full h-full flex items-center justify-center relative p-4 bg-slate-900/40">
      {/* Base Avatar Figure Layer */}
      <div className="w-full h-full max-h-[480px] rounded-2xl overflow-hidden relative flex items-center justify-center">
        <img 
          src="https://cdna.artstation.com/p/assets/images/images/020/789/678/large/daniel-spagnol-pose-01.jpg?1569187463" 
          alt="Character Model Base" 
          className="w-full h-full object-cover brightness-95 rounded-2xl"
        />

        {/* Dynamic Clothing Overlay Shield Layer */}
        <div className="absolute inset-x-0 bottom-0 top-1/3 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 border-t border-white/20 animate-fade-in">
          <span className="text-white text-xs font-bold tracking-widest bg-amber-500 px-3 py-1 rounded-full uppercase mb-2 shadow-lg">
            Equipped Layer
          </span>
          <img 
            src={layerImages[selectedTop] || layerImages['top-1']} 
            alt="Equipped Apparel Asset" 
            className="w-24 h-24 object-cover rounded-xl border-2 border-lime-400 shadow-2xl transform scale-105 transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
}