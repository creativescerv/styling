import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BagItem {
  id: string;
  name: string;
  image: string;
  price?: string;
}

interface AccessoryItem {
  id: string;
  name: string;
  image: string;
  category: string;
  price?: string;
}

interface PoseItem {
  id: string;
  name: string;
  image: string;
  description: string;
}

interface LocationItem {
  id: string;
  name: string;
  image: string;
  description: string;
  lighting: string;
}

interface OutfitSlideProps {
  theme: string;
  outfitImage: string;
  bags: BagItem[];
  accessories: AccessoryItem[];
  poses: PoseItem[];
  locations: LocationItem[];
  stylingNotes: string;
  photoNotes: string;
  isActive: boolean;
}

const OutfitSlide = ({ theme, outfitImage, bags, accessories, poses, locations, stylingNotes, photoNotes, isActive }: OutfitSlideProps) => {
  const [activeTab, setActiveTab] = useState<'styling' | 'photo'>('styling');
  return (
    <div className={`w-full h-full transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'}`}>
      {/* Main container with editorial grid */}
      <div className="h-full bg-stone-50 relative">
        {/* Grid lines for editorial structure */}
        <div className="absolute inset-0 opacity-20">
          {/* Vertical lines */}
          <div className="absolute left-1/4 top-0 w-px h-full bg-amber-900"></div>
          <div className="absolute left-2/4 top-0 w-px h-full bg-amber-900"></div>
          <div className="absolute left-3/4 top-0 w-px h-full bg-amber-900"></div>
          {/* Horizontal lines */}
          <div className="absolute top-1/4 left-0 h-px w-full bg-amber-900"></div>
          <div className="absolute top-2/4 left-0 h-px w-full bg-amber-900"></div>
          <div className="absolute top-3/4 left-0 h-px w-full bg-amber-900"></div>
        </div>

        {/* Content overlay */}
        <div className="relative z-10 h-full p-8 flex flex-col">
          {/* Header section with tabs */}
          <div className="mb-8">
            <div className="border-b border-amber-900/30 pb-4">
              <h1 className="font-serif text-4xl text-amber-900 tracking-wide uppercase mb-4">
                {theme}
              </h1>
              
              {/* Tab navigation */}
              <div className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('styling')}
                  className={`font-sans text-sm uppercase tracking-wider pb-2 border-b-2 transition-colors
                    ${activeTab === 'styling' 
                      ? 'border-amber-900 text-amber-900' 
                      : 'border-transparent text-amber-900/60 hover:text-amber-900/80'
                    }`}
                >
                  Styling Guide
                </button>
                <button
                  onClick={() => setActiveTab('photo')}
                  className={`font-sans text-sm uppercase tracking-wider pb-2 border-b-2 transition-colors
                    ${activeTab === 'photo' 
                      ? 'border-amber-900 text-amber-900' 
                      : 'border-transparent text-amber-900/60 hover:text-amber-900/80'
                    }`}
                >
                  Photo Direction
                </button>
              </div>
            </div>
          </div>

          {/* Main content area */}
          {activeTab === 'styling' ? (
            <>
              <div className="flex-1 grid grid-cols-12 gap-6">
                {/* Left side - Bags */}
                <div className="col-span-2 flex flex-col justify-start space-y-6 pt-8">
                  <div className="text-center mb-4">
                    <h3 className="font-serif text-amber-900 mb-2 uppercase tracking-wide">Bags</h3>
                    <div className="w-8 h-px bg-amber-900 mx-auto"></div>
                  </div>
                  
                  {bags.map((bag, index) => (
                    <div key={bag.id} className="text-center">
                      <div className="mb-3 border border-amber-900/20 p-3 bg-white/80">
                        <ImageWithFallback
                          src={bag.image}
                          alt={bag.name}
                          className="w-full h-24 object-cover"
                        />
                      </div>
                      <div className="font-sans text-xs text-amber-900/80 uppercase tracking-wider">
                        {bag.name}
                      </div>
                      {bag.price && (
                        <div className="font-sans text-xs text-amber-900/60 mt-1">
                          {bag.price}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Central outfit image */}
                <div className="col-span-6 flex items-center justify-center">
                  <div className="relative">
                    <div className="border-2 border-amber-900/30 p-2 bg-white/90">
                      <ImageWithFallback
                        src={outfitImage}
                        alt={`${theme} outfit`}
                        className="w-80 h-[480px] object-cover"
                      />
                    </div>
                    {/* Decorative corner elements */}
                    <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-amber-900"></div>
                    <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-amber-900"></div>
                    <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-amber-900"></div>
                    <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-amber-900"></div>
                  </div>
                </div>

                {/* Right side - Accessories */}
                <div className="col-span-4 flex flex-col justify-start space-y-4 pt-8">
                  <div className="text-center mb-4">
                    <h3 className="font-serif text-amber-900 mb-2 uppercase tracking-wide">Accessories</h3>
                    <div className="w-8 h-px bg-amber-900 mx-auto"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {accessories.map((accessory, index) => (
                      <div key={accessory.id} className="text-center">
                        <div className="mb-2 border border-amber-900/20 p-2 bg-white/80">
                          <ImageWithFallback
                            src={accessory.image}
                            alt={accessory.name}
                            className="w-full h-20 object-cover"
                          />
                        </div>
                        <div className="font-sans text-xs text-amber-900/60 uppercase tracking-wider mb-1">
                          {accessory.category}
                        </div>
                        <div className="font-sans text-xs text-amber-900/80">
                          {accessory.name}
                        </div>
                        {accessory.price && (
                          <div className="font-sans text-xs text-amber-900/60 mt-1">
                            {accessory.price}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom styling notes */}
              <div className="mt-8 border-t border-amber-900/30 pt-6">
                <div className="max-w-2xl mx-auto text-center">
                  <h3 className="font-serif text-lg text-amber-900 mb-3 uppercase tracking-wide">
                    Styling Notes
                  </h3>
                  <p className="font-sans text-sm text-amber-900/70 leading-relaxed">
                    {stylingNotes}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex-1 grid grid-cols-12 gap-6">
                {/* Left side - Model Poses */}
                <div className="col-span-6 flex flex-col justify-start space-y-6 pt-8">
                  <div className="text-center mb-6">
                    <h3 className="font-serif text-amber-900 mb-2 uppercase tracking-wide">Model Poses</h3>
                    <div className="w-8 h-px bg-amber-900 mx-auto"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {poses.map((pose, index) => (
                      <div key={pose.id} className="text-center">
                        <div className="mb-3 border border-amber-900/20 p-2 bg-white/80">
                          <ImageWithFallback
                            src={pose.image}
                            alt={pose.name}
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <div className="font-sans text-xs text-amber-900/80 uppercase tracking-wider mb-1">
                          {pose.name}
                        </div>
                        <div className="font-sans text-xs text-amber-900/60 leading-relaxed">
                          {pose.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side - Shooting Locations */}
                <div className="col-span-6 flex flex-col justify-start space-y-6 pt-8">
                  <div className="text-center mb-6">
                    <h3 className="font-serif text-amber-900 mb-2 uppercase tracking-wide">Locations</h3>
                    <div className="w-8 h-px bg-amber-900 mx-auto"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {locations.map((location, index) => (
                      <div key={location.id} className="text-center">
                        <div className="mb-3 border border-amber-900/20 p-2 bg-white/80">
                          <ImageWithFallback
                            src={location.image}
                            alt={location.name}
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <div className="font-sans text-xs text-amber-900/80 uppercase tracking-wider mb-1">
                          {location.name}
                        </div>
                        <div className="font-sans text-xs text-amber-900/60 leading-relaxed mb-2">
                          {location.description}
                        </div>
                        <div className="font-sans text-xs text-amber-900/50 italic">
                          {location.lighting}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom photo direction notes */}
              <div className="mt-8 border-t border-amber-900/30 pt-6">
                <div className="max-w-2xl mx-auto text-center">
                  <h3 className="font-serif text-lg text-amber-900 mb-3 uppercase tracking-wide">
                    Photo Direction
                  </h3>
                  <p className="font-sans text-sm text-amber-900/70 leading-relaxed">
                    {photoNotes}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default function StylingTemplate() {
  const [activeSlide, setActiveSlide] = useState(0);

  const outfitData = [
    {
      theme: "Business Chic",
      outfitImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=600&fit=crop",
      bags: [
        {
          id: "1",
          name: "Executive Tote",
          image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop",
          price: "$345"
        },
        {
          id: "2",
          name: "Structured Satchel",
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
          price: "$280"
        }
      ],
      accessories: [
        {
          id: "a1",
          name: "Gold Watch",
          category: "Watch",
          image: "https://images.unsplash.com/photo-1600003014608-c2ccc1570a65?w=200&h=200&fit=crop",
          price: "$450"
        },
        {
          id: "a2",
          name: "Pointed Pumps",
          category: "Shoes",
          image: "https://images.unsplash.com/photo-1663739963346-1212685c0be7?w=200&h=200&fit=crop",
          price: "$195"
        },
        {
          id: "a3",
          name: "Pearl Studs",
          category: "Jewelry",
          image: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=200&h=200&fit=crop",
          price: "$85"
        },
        {
          id: "a4",
          name: "Silk Scarf",
          category: "Scarf",
          image: "https://images.unsplash.com/photo-1743324690186-f73b614bc2c5?w=200&h=200&fit=crop",
          price: "$125"
        }
      ],
      poses: [
        {
          id: "p1",
          name: "Power Stance",
          image: "https://images.unsplash.com/photo-1645220127753-e9282320bb56?w=300&h=400&fit=crop",
          description: "Confident standing pose with hands on hips, direct eye contact"
        },
        {
          id: "p2",
          name: "Desk Lean",
          image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop",
          description: "Casual lean against desk or chair, one leg crossed"
        },
        {
          id: "p3",
          name: "Walking Shot",
          image: "https://images.unsplash.com/photo-1645220127753-e9282320bb56?w=300&h=400&fit=crop",
          description: "Mid-stride confident walk, bag in motion"
        },
        {
          id: "p4",
          name: "Meeting Pose",
          image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop",
          description: "Seated at conference table, hands clasped professionally"
        }
      ],
      locations: [
        {
          id: "l1",
          name: "Modern Office",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&h=400&fit=crop",
          description: "Clean lines, glass walls, minimalist furniture",
          lighting: "Natural window light, avoid harsh fluorescents"
        },
        {
          id: "l2",
          name: "Executive Boardroom",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&h=400&fit=crop",
          description: "Formal conference room with long table",
          lighting: "Overhead lighting balanced with natural light"
        },
        {
          id: "l3",
          name: "City Building Lobby",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&h=400&fit=crop",
          description: "High ceiling, marble floors, professional atmosphere",
          lighting: "Dramatic architectural lighting"
        },
        {
          id: "l4",
          name: "Rooftop Terrace",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300&h=400&fit=crop",
          description: "City skyline backdrop, professional outdoor setting",
          lighting: "Golden hour or soft overcast for even lighting"
        }
      ],
      stylingNotes: "Pair with pointed-toe pumps in nude or black. Keep jewelry minimal with gold accents. Hair pulled back in a low chignon for polished sophistication. Neutral makeup with defined eyes and nude lips.",
      photoNotes: "Focus on power poses that convey confidence and professionalism. Use clean, structured environments that complement the outfit's sharp lines. Maintain eye contact with camera for authority. Keep bag placement intentional - either carried confidently or placed strategically as a prop."
    },
    {
      theme: "Airport Look",
      outfitImage: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=600&fit=crop",
      bags: [
        {
          id: "3",
          name: "Crossbody Travel",
          image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop",
          price: "$195"
        },
        {
          id: "4",
          name: "Convertible Backpack",
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
          price: "$225"
        }
      ],
      accessories: [
        {
          id: "a5",
          name: "Aviator Sunglasses",
          category: "Sunglasses",
          image: "https://images.unsplash.com/photo-1722842529466-3c00784630a5?w=200&h=200&fit=crop",
          price: "$165"
        },
        {
          id: "a6",
          name: "Comfort Sneakers",
          category: "Shoes",
          image: "https://images.unsplash.com/photo-1625622176741-a21f738d0756?w=200&h=200&fit=crop",
          price: "$120"
        },
        {
          id: "a7",
          name: "Cashmere Scarf",
          category: "Scarf",
          image: "https://images.unsplash.com/photo-1743324690186-f73b614bc2c5?w=200&h=200&fit=crop",
          price: "$180"
        },
        {
          id: "a8",
          name: "Simple Studs",
          category: "Jewelry",
          image: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=200&h=200&fit=crop",
          price: "$45"
        }
      ],
      poses: [
        {
          id: "p5",
          name: "Terminal Walk",
          image: "https://images.unsplash.com/photo-1742210710336-b37045df9c79?w=300&h=400&fit=crop",
          description: "Natural walking pace with rolling luggage, looking ahead"
        },
        {
          id: "p6",
          name: "Gate Waiting",
          image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=400&fit=crop",
          description: "Relaxed seated pose, bag at side, phone or book in hand"
        },
        {
          id: "p7",
          name: "Check-in Stand",
          image: "https://images.unsplash.com/photo-1742210710336-b37045df9c79?w=300&h=400&fit=crop",
          description: "Standing with documents, bag cross-body for security"
        },
        {
          id: "p8",
          name: "Looking Out Window",
          image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=400&fit=crop",
          description: "Contemplative pose watching planes, profile or 3/4 angle"
        }
      ],
      locations: [
        {
          id: "l5",
          name: "Airport Terminal",
          image: "https://images.unsplash.com/photo-1706544132533-c2828a971fd0?w=300&h=400&fit=crop",
          description: "Modern terminal with large windows and departure boards",
          lighting: "Bright natural light from large windows"
        },
        {
          id: "l6",
          name: "Departure Gate",
          image: "https://images.unsplash.com/photo-1706544132533-c2828a971fd0?w=300&h=400&fit=crop",
          description: "Gate seating area with runway views",
          lighting: "Mix of fluorescent and natural window light"
        },
        {
          id: "l7",
          name: "Airport Lounge",
          image: "https://images.unsplash.com/photo-1706544132533-c2828a971fd0?w=300&h=400&fit=crop",
          description: "Comfortable seating, modern design, quieter environment",
          lighting: "Soft ambient lighting with natural accents"
        },
        {
          id: "l8",
          name: "Baggage Claim",
          image: "https://images.unsplash.com/photo-1706544132533-c2828a971fd0?w=300&h=400&fit=crop",
          description: "Arrival area with carousel and directional signage",
          lighting: "Bright overhead lighting, avoid harsh shadows"
        }
      ],
      stylingNotes: "Comfortable sneakers are essential. Layer with a cashmere scarf for warmth. Minimal jewelry that won't set off security. Fresh-faced makeup with tinted moisturizer and lip balm. Hair in a low ponytail or top knot.",
      photoNotes: "Capture the ease and comfort of travel while maintaining style. Use the architectural elements of airports for interesting backgrounds. Show movement and purpose - this look is about getting places efficiently. Keep poses natural and unstaged, as if caught in authentic travel moments."
    },
    {
      theme: "Casual Weekend",
      outfitImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=600&fit=crop",
      bags: [
        {
          id: "5",
          name: "Slouchy Hobo",
          image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop",
          price: "$165"
        },
        {
          id: "6",
          name: "Canvas Tote",
          image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop",
          price: "$95"
        }
      ],
      accessories: [
        {
          id: "a9",
          name: "White Sneakers",
          category: "Shoes",
          image: "https://images.unsplash.com/photo-1625622176741-a21f738d0756?w=200&h=200&fit=crop",
          price: "$95"
        },
        {
          id: "a10",
          name: "Layered Necklaces",
          category: "Jewelry",
          image: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=200&h=200&fit=crop",
          price: "$65"
        },
        {
          id: "a11",
          name: "Round Sunglasses",
          category: "Sunglasses",
          image: "https://images.unsplash.com/photo-1722842529466-3c00784630a5?w=200&h=200&fit=crop",
          price: "$85"
        },
        {
          id: "a12",
          name: "Denim Jacket",
          category: "Outerwear",
          image: "https://images.unsplash.com/photo-1743324690186-f73b614bc2c5?w=200&h=200&fit=crop",
          price: "$145"
        }
      ],
      poses: [
        {
          id: "p9",
          name: "Coffee Shop Casual",
          image: "https://images.unsplash.com/photo-1742210710336-b37045df9c79?w=300&h=400&fit=crop",
          description: "Relaxed seated pose with coffee cup, genuine smile"
        },
        {
          id: "p10",
          name: "Market Stroll",
          image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=400&fit=crop",
          description: "Easy walking pace, bag over shoulder, looking at surroundings"
        },
        {
          id: "p11",
          name: "Park Bench",
          image: "https://images.unsplash.com/photo-1742210710336-b37045df9c79?w=300&h=400&fit=crop",
          description: "Comfortable seated pose, one leg tucked under"
        },
        {
          id: "p12",
          name: "Window Shopping",
          image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=400&fit=crop",
          description: "Standing pose looking at shop window, profile angle"
        }
      ],
      locations: [
        {
          id: "l9",
          name: "Neighborhood Cafe",
          image: "https://images.unsplash.com/photo-1653243323911-b360256a5e7e?w=300&h=400&fit=crop",
          description: "Cozy interior with wooden tables and natural textures",
          lighting: "Warm natural light from windows, avoid direct sun"
        },
        {
          id: "l10",
          name: "Local Market",
          image: "https://images.unsplash.com/photo-1653243323911-b360256a5e7e?w=300&h=400&fit=crop",
          description: "Farmers market or artisan stalls, colorful backgrounds",
          lighting: "Outdoor shade or tent coverage for even lighting"
        },
        {
          id: "l11",
          name: "City Park",
          image: "https://images.unsplash.com/photo-1653243323911-b360256a5e7e?w=300&h=400&fit=crop",
          description: "Tree-lined paths, benches, natural green backdrop",
          lighting: "Dappled shade under trees, golden hour preferred"
        },
        {
          id: "l12",
          name: "Boutique Street",
          image: "https://images.unsplash.com/photo-1653243323911-b360256a5e7e?w=300&h=400&fit=crop",
          description: "Charming storefronts, interesting architecture",
          lighting: "Open shade or overcast for soft, even lighting"
        }
      ],
      stylingNotes: "White sneakers or ankle boots work perfectly. Add delicate layered necklaces and stacked rings. Natural waves or a messy bun for effortless style. Dewy skin with cream blush and tinted lip balm.",
      photoNotes: "Embrace the relaxed, effortless nature of weekend style. Use warm, inviting locations that feel approachable and friendly. Focus on candid, lifestyle-oriented poses that show the outfit in real-life scenarios. Capture the joy and freedom of weekend leisure."
    },
    {
      theme: "Night Out",
      outfitImage: "https://images.unsplash.com/photo-1566479179817-c7bae8ecb7ee?w=500&h=600&fit=crop",
      bags: [
        {
          id: "7",
          name: "Evening Clutch",
          image: "https://images.unsplash.com/photo-1506629905607-46cc4d0a5ade?w=300&h=300&fit=crop",
          price: "$285"
        },
        {
          id: "8",
          name: "Mini Chain Bag",
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
          price: "$320"
        }
      ],
      accessories: [
        {
          id: "a13",
          name: "Statement Heels",
          category: "Shoes",
          image: "https://images.unsplash.com/photo-1663739963346-1212685c0be7?w=200&h=200&fit=crop",
          price: "$285"
        },
        {
          id: "a14",
          name: "Gold Earrings",
          category: "Jewelry",
          image: "https://images.unsplash.com/photo-1553926297-57bb350c4f08?w=200&h=200&fit=crop",
          price: "$195"
        },
        {
          id: "a15",
          name: "Cocktail Ring",
          category: "Jewelry",
          image: "https://images.unsplash.com/photo-1600003014608-c2ccc1570a65?w=200&h=200&fit=crop",
          price: "$165"
        },
        {
          id: "a16",
          name: "Evening Wrap",
          category: "Outerwear",
          image: "https://images.unsplash.com/photo-1743324690186-f73b614bc2c5?w=200&h=200&fit=crop",
          price: "$225"
        }
      ],
      poses: [
        {
          id: "p13",
          name: "Confident Entrance",
          image: "https://images.unsplash.com/photo-1747872474600-1db7770851d2?w=300&h=400&fit=crop",
          description: "Dramatic entrance pose, one hand on hip, direct gaze"
        },
        {
          id: "p14",
          name: "Cocktail Hold",
          image: "https://images.unsplash.com/photo-1566479179817-c7bae8ecb7ee?w=300&h=400&fit=crop",
          description: "Elegant pose holding cocktail glass, slight smile"
        },
        {
          id: "p15",
          name: "City Lights",
          image: "https://images.unsplash.com/photo-1747872474600-1db7770851d2?w=300&h=400&fit=crop",
          description: "Silhouette against city lights, bag clutched elegantly"
        },
        {
          id: "p16",
          name: "Restaurant Seated",
          image: "https://images.unsplash.com/photo-1566479179817-c7bae8ecb7ee?w=300&h=400&fit=crop",
          description: "Sophisticated seated pose at dinner table"
        }
      ],
      locations: [
        {
          id: "l13",
          name: "Rooftop Bar",
          image: "https://images.unsplash.com/photo-1640731852482-8dfd8ab257de?w=300&h=400&fit=crop",
          description: "City skyline backdrop, sophisticated atmosphere",
          lighting: "Moody evening lighting with city lights bokeh"
        },
        {
          id: "l14",
          name: "Upscale Restaurant",
          image: "https://images.unsplash.com/photo-1640731852482-8dfd8ab257de?w=300&h=400&fit=crop",
          description: "Elegant dining room with ambient lighting",
          lighting: "Warm candlelight mixed with soft architectural lighting"
        },
        {
          id: "l15",
          name: "Hotel Lobby",
          image: "https://images.unsplash.com/photo-1640731852482-8dfd8ab257de?w=300&h=400&fit=crop",
          description: "Luxurious lobby with marble and dramatic lighting",
          lighting: "Dramatic accent lighting, avoid overhead fluorescents"
        },
        {
          id: "l16",
          name: "City Street Night",
          image: "https://images.unsplash.com/photo-1640731852482-8dfd8ab257de?w=300&h=400&fit=crop",
          description: "Urban night scene with neon and street lights",
          lighting: "Creative use of ambient street lighting and neon"
        }
      ],
      stylingNotes: "Statement heels in metallic or patent leather. Bold jewelry with geometric shapes or pearls. Sleek hair styled in waves or an elegant updo. Dramatic eye makeup with winged liner and bold lips.",
      photoNotes: "Create drama and sophistication with mood lighting and elegant poses. Use the glamorous atmosphere of evening venues to enhance the outfit's impact. Focus on confidence and allure - poses should feel deliberate and striking. Play with shadows and city lights for atmospheric depth."
    }
  ];

  return (
    <div className="w-full h-screen bg-stone-50">
      <div className="h-full flex">
        {/* Sidebar navigation */}
        <div className="w-64 bg-white border-r border-amber-900/20 p-6">
          <div className="mb-8">
            <h2 className="font-serif text-2xl text-amber-900 mb-2">Styling Guide</h2>
            <div className="w-12 h-px bg-amber-900"></div>
          </div>
          
          <nav className="space-y-4">
            {outfitData.map((outfit, index) => (
              <button
                key={outfit.theme}
                onClick={() => setActiveSlide(index)}
                className={`w-full text-left p-3 rounded-none border border-transparent transition-colors
                  ${index === activeSlide 
                    ? 'border-amber-900/30 bg-amber-50' 
                    : 'hover:border-amber-900/20 hover:bg-amber-50/50'
                  }`}
              >
                <div className="font-serif text-amber-900 mb-1">{outfit.theme}</div>
                <div className="font-sans text-xs text-amber-900/60 uppercase tracking-wider">
                  Look {index + 1}
                </div>
              </button>
            ))}
          </nav>

          <div className="mt-12 pt-6 border-t border-amber-900/20">
            <div className="font-sans text-xs text-amber-900/60 uppercase tracking-wider mb-2">
              Collection
            </div>
            <div className="font-serif text-amber-900">
              Spring/Summer 2024
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 relative">
          {outfitData.map((outfit, index) => (
            <OutfitSlide
              key={outfit.theme}
              theme={outfit.theme}
              outfitImage={outfit.outfitImage}
              bags={outfit.bags}
              accessories={outfit.accessories}
              poses={outfit.poses}
              locations={outfit.locations}
              stylingNotes={outfit.stylingNotes}
              photoNotes={outfit.photoNotes}
              isActive={index === activeSlide}
            />
          ))}
        </div>
      </div>
    </div>
  );
}