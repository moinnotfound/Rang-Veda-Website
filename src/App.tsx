/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  MapPin, 
  Star, 
  Flame, 
  BookOpen, 
  Heart, 
  ChevronRight, 
  ShieldCheck, 
  RotateCcw 
} from "lucide-react";

import { Product, CartItem } from "./types";
import { PRODUCTS } from "./data";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import ProductDetailModal from "./components/ProductDetailModal";
import CartDrawer from "./components/CartDrawer";
import RitualAlchemist from "./components/RitualAlchemist";
import PhotoFolder from "./components/PhotoFolder";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'oral' | 'soap' | 'candle'>('all');

  // Helper variables for generated assets
  const assets = {
    hero: "/assets/images/hero_banner_1783887877901.jpg",
    soap: "/assets/images/sandalwood_soap_1783887890667.jpg",
    candle: "/assets/images/jasmine_candle_1783887903028.jpg",
    toothpaste: "/assets/images/neem_saffron_toothpaste_1783887915243.jpg"
  };

  // 1. ADD TO BASKET SINGLE ITEM
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { product, quantity }];
    });
    setCartOpen(true); // Open drawer automatically for excellent feedback!
  };

  // 2. ADD MULTIPLE ITEMS (ALCHEMIST RECOMMENDATION BUNDLE)
  const handleAddMultipleToCart = (productsList: Product[]) => {
    setCartItems((prevItems) => {
      let updated = [...prevItems];
      productsList.forEach((product) => {
        const existing = updated.find((item) => item.product.id === product.id);
        if (existing) {
          updated = updated.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          updated.push({ product, quantity: 1 });
        }
      });
      return updated;
    });
    setCartOpen(true);
  };

  // 3. UPDATE BASKET QUANTITY
  const handleUpdateQty = (productId: string, qty: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  // 4. REMOVE ITEM FROM BASKET
  const handleRemoveItem = (productId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  // 5. CLEAR BASKET COMPLETELY
  const handleClearCart = () => {
    setCartItems([]);
  };

  // 6. SCROLL ROUTER TO SECTION
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Product categories filtering mapping
  const filteredProducts = PRODUCTS.filter((p) => {
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'oral') return p.category === 'toothbrush' || p.category === 'toothpaste';
    return p.category === categoryFilter;
  });

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Journal entries definitions
  const journalEntries = [
    {
      title: "The Classical Art of Snana",
      excerpt: "Unpacking classical purificatory bathing rules. Discover why ancient texts prescribe cold-pressed Sandalwood oil and Vetiver fibers to shield subtle vital energy boundaries before modern daily stress.",
      date: "Aashadha Bloom, 2026",
      readTime: "7 Min Read"
    },
    {
      title: "The Olfactory Chemistry of Mysore Sandalwood Oil",
      excerpt: "An exploration into why Karnataka's government-controlled plantations yield the absolute standard for premium alpha-santalol concentration, calming the amygdala and promoting deeply restorative meditative brain states.",
      date: "Shravana Rain, 2026",
      readTime: "5 Min Read"
    },
    {
      title: "Clove & Holy Basil: Oral Lore of the Vedas",
      excerpt: "Long before foaming agents dominated oral care, Indian households relied on anti-microbial neem bark and crushed clove resins. We examine the botanical data upholding these pristine, timeless habits.",
      date: "Bhadrapada Dawn, 2026",
      readTime: "6 Min Read"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F3E9DA] text-[#211915] font-sans overflow-x-hidden selection:bg-[#6E1423] selection:text-[#F3E9DA]">
      {/* 1. STICKY BRAND HEADER */}
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setCartOpen(true)} 
        onNavClick={handleScrollToSection} 
      />

      {/* 2. HERO STORY BANNER HERO */}
      <section className="relative w-full border-b border-[#D9A441]/30 py-12 md:py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text: Brand Manifesto & Intro */}
          <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8 order-2 lg:order-1 relative z-10 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <span className="text-[10px] tracking-[0.3em] font-mono font-bold text-[#6E1423] bg-[#E8DEC9]/50 border border-[#D9A441]/35 px-4 py-1.5 rounded-full flex items-center gap-1.5 uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                <span>Now Enrolling Bespoke Devotees</span>
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#211915] leading-[1.1]">
                Everyday Rituals,<br />
                <span className="text-[#6E1423] italic">Treated as Devotion.</span>
              </h1>
              <p className="font-serif text-lg md:text-xl text-[#0B4F4A]/80 italic mt-1">
                "Luxury for the Indian home altar of self-care."
              </p>
            </div>

            <p className="text-[13px] md:text-sm leading-relaxed text-[#211915]/80 font-sans max-w-lg mx-auto lg:mx-0">
              Rang & Veda elevates basic everyday hygiene objects—toothbrushes, toothpaste, soaps, and candles—into sacred sensory events. We combine genuine classical ingredients, artisanal Moradabad brass castings, and sustainably felled Indian wood, bound inside a visual language of modern, clean editorial design.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
              <button
                onClick={() => handleScrollToSection("shop-section")}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#6E1423] hover:bg-[#0B4F4A] text-[#F3E9DA] text-xs font-mono font-bold tracking-[0.25em] uppercase rounded-md shadow-md transition-all duration-300 cursor-pointer"
              >
                ENTER THE APOTHECARY
              </button>
              
              <button
                onClick={() => handleScrollToSection("alchemist-section")}
                className="w-full sm:w-auto px-6 py-3.5 border border-[#6E1423] hover:bg-[#6E1423] hover:text-[#F3E9DA] text-[#6E1423] text-xs font-mono font-bold tracking-[0.2em] uppercase rounded-md transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#D9A441]" />
                <span>RITUAL ALCHEMIST</span>
              </button>
            </div>
          </div>

          {/* Right Image: Big Cinematic Visual */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            {/* Elegant Golden Picture Frame Border */}
            <div className="absolute inset-0 border border-[#D9A441] transform translate-x-3 translate-y-3 rounded-lg pointer-events-none z-0"></div>
            
            <div className="relative overflow-hidden rounded-lg border-2 border-[#D9A441] shadow-2xl z-10 bg-[#E8DEC9]">
              <img
                src={assets.hero}
                alt="Rang & Veda Luxury Altar Scene"
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-[16/9] object-cover hover:scale-105 transition-transform duration-[2000ms] ease-out"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 3. SCROLLING TRADITIONAL MARQUEE */}
      <div className="w-full bg-[#211915] text-[#D9A441] border-y border-[#D9A441] py-4 overflow-hidden select-none font-mono text-[10px] tracking-[0.35em] uppercase flex">
        <div className="flex gap-20 shrink-0 min-w-full animate-[marquee_25s_linear_infinite]">
          <span>SHUDDH · PURE · ROOTED · LUXE</span>
          <span>•</span>
          <span>TRADING CLASSICAL BOTANICAL FORMULAS FOR THE SOUL'S ALTAR</span>
          <span>•</span>
          <span>100% LEGAL KARNATAKA SANDALWOOD</span>
          <span>•</span>
          <span>HAND-HAMMERED MORADABAD BRASS DIXAS</span>
          <span>•</span>
          <span>SHUDDH · PURE · ROOTED · LUXE</span>
        </div>
        <div className="flex gap-20 shrink-0 min-w-full animate-[marquee_25s_linear_infinite]" aria-hidden="true">
          <span>SHUDDH · PURE · ROOTED · LUXE</span>
          <span>•</span>
          <span>TRADING CLASSICAL BOTANICAL FORMULAS FOR THE SOUL'S ALTAR</span>
          <span>•</span>
          <span>100% LEGAL KARNATAKA SANDALWOOD</span>
          <span>•</span>
          <span>HAND-HAMMERED MORADABAD BRASS DIXAS</span>
          <span>•</span>
          <span>SHUDDH · PURE · ROOTED · LUXE</span>
        </div>
      </div>

      {/* Marquee Keyframes injection */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>

      {/* 4. THE CORE SHOPPING CATALOG SECTION */}
      <section id="shop-section" className="max-w-7xl mx-auto px-4 md:px-8 py-20 flex flex-col gap-12 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9A441]/20 pb-8">
          <div className="flex flex-col gap-2">
            <span className="text-[9px] tracking-[0.25em] font-mono font-bold text-[#6E1423] uppercase">The Collection Catalog</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#211915] font-medium leading-tight">Elevated Devotion Essentials</h2>
            <p className="text-xs text-[#211915]/60 font-mono mt-1">4 core formulations, meticulously optimized.</p>
          </div>

          {/* Categorical filters buttons */}
          <div className="flex flex-wrap gap-2.5 font-mono text-[10px] tracking-widest font-bold uppercase">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-4 py-2.5 rounded border transition-all cursor-pointer ${categoryFilter === 'all' ? 'bg-[#6E1423] text-[#F3E9DA] border-[#D9A441]' : 'border-[#D9A441]/30 hover:border-[#6E1423]'}`}
            >
              All Formulas
            </button>
            <button
              onClick={() => setCategoryFilter('soap')}
              className={`px-4 py-2.5 rounded border transition-all cursor-pointer ${categoryFilter === 'soap' ? 'bg-[#6E1423] text-[#F3E9DA] border-[#D9A441]' : 'border-[#D9A441]/30 hover:border-[#6E1423]'}`}
            >
              Snana Blocks (Soaps)
            </button>
            <button
              onClick={() => setCategoryFilter('candle')}
              className={`px-4 py-2.5 rounded border transition-all cursor-pointer ${categoryFilter === 'candle' ? 'bg-[#6E1423] text-[#F3E9DA] border-[#D9A441]' : 'border-[#D9A441]/30 hover:border-[#6E1423]'}`}
            >
              Diya Absolutes (Candles)
            </button>
            <button
              onClick={() => setCategoryFilter('oral')}
              className={`px-4 py-2.5 rounded border transition-all cursor-pointer ${categoryFilter === 'oral' ? 'bg-[#6E1423] text-[#F3E9DA] border-[#D9A441]' : 'border-[#D9A441]/30 hover:border-[#6E1423]'}`}
            >
              Sacred Oral (Dental)
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onViewDetails={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE RITUAL ALCHEMIST COMPONENT CONTAINER */}
      <section id="alchemist-section" className="w-full bg-[#E8DEC9]/20 border-t border-b border-[#D9A441]/20 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <RitualAlchemist 
            onAddMultipleToCart={handleAddMultipleToCart} 
            onViewProductDetails={(p) => setSelectedProduct(p)} 
          />
        </div>
      </section>

      {/* 6. ETHICAL GEOGRAPHY & SACRED SOURCING */}
      <section id="sourcing-section" className="max-w-7xl mx-auto px-4 md:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Sourcing details narrative */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] tracking-[0.25em] font-mono font-bold text-[#6E1423] uppercase">CREED & COMMODITY</span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#211915] font-medium leading-tight">The Sourcing Coordinates of India</h2>
          </div>

          <p className="text-[13px] leading-relaxed text-[#211915]/80 font-sans">
            Every material element comprising a Rang & Veda ritual is sourced with high ecological and historical consciousness. We reject commercial mass synthetic substitutes. Instead, we map our supply chain to small heritage communities preserving ancient craftsmanship:
          </p>

          <div className="flex flex-col gap-4 border-l border-[#D9A441]/40 pl-5 mt-2">
            <div>
              <span className="text-[10px] tracking-wider font-mono font-bold text-[#6E1423] block uppercase">Pampore, Jammu & Kashmir (Saffron Threads)</span>
              <p className="text-xs text-[#211915]/75 mt-0.5 leading-relaxed">
                Hand-picked autumn Crocus sativus threads from local Kashmiri growers, selected for highly concentrated carotenoid whitening active compounds.
              </p>
            </div>

            <div>
              <span className="text-[10px] tracking-wider font-mono font-bold text-[#0B4F4A] block uppercase">Jodhpur & Moradabad (Brass & Copper Work)</span>
              <p className="text-xs text-[#211915]/75 mt-0.5 leading-relaxed">
                Hand-hammered heavy pure brass vessels carved by hereditary metal-casters. Designed to be cleaned and infinitely repurposed as tea-altars or spice boxes.
              </p>
            </div>

            <div>
              <span className="text-[10px] tracking-wider font-mono font-bold text-[#211915]/80 block uppercase">Mysore, Karnataka (Pure Sandalwood Oil)</span>
              <p className="text-xs text-[#211915]/75 mt-0.5 leading-relaxed">
                100% legally cultivated and state-certified Santalum album wood distillate, promoting the conservation of old growth forest ecosystems while employing local community cooperatives.
              </p>
            </div>
          </div>
        </div>

        {/* Cinematic Imagery representing Sourcing (e.g., our Sandalwood Soap image is gorgeous!) */}
        <div className="lg:col-span-7 relative">
          <div className="absolute inset-0 border border-[#D9A441] transform translate-x-[-12px] translate-y-3 rounded-lg pointer-events-none z-0"></div>
          
          <div className="relative overflow-hidden rounded-lg border-2 border-[#D9A441] shadow-xl z-10 bg-[#E8DEC9]">
            <img
              src={assets.soap}
              alt="Artisanal Mysore Sandalwood Sourcing"
              referrerPolicy="no-referrer"
              className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-[1500ms] ease-out"
            />
            <div className="absolute bottom-4 left-4 bg-[#211915]/90 backdrop-blur-md text-[#D9A441] text-[9px] tracking-widest font-mono p-3 rounded border border-[#D9A441]/25">
              MYSORE, STATE OF KARNATAKA COORDINATES: 12.2958° N, 76.6394° E
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO ARCHIVE CABINET FOLDER */}
      <section id="photo-folder-section" className="w-full bg-[#EAD8B1]/10 border-t border-b border-[#D9A441]/20 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <PhotoFolder 
            onAddToCart={(p) => handleAddToCart(p, 1)} 
            onViewProductDetails={(p) => setSelectedProduct(p)} 
          />
        </div>
      </section>

      {/* 7. THE READING JOURNAL SECTION */}
      <section id="journal-section" className="w-full bg-[#E8DEC9]/40 border-t border-[#D9A441]/25 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <span className="text-[9px] tracking-[0.25em] font-mono font-bold text-[#6E1423] uppercase">THE APOTHECARY GAZETTE</span>
            <h2 className="font-serif text-3xl text-[#211915] font-medium">Bespoke Ritual Journal</h2>
            <p className="text-xs text-[#211915]/60 font-mono mt-1">Deep, slow-read botanical research essays.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {journalEntries.map((entry, idx) => (
              <article 
                key={idx}
                className="bg-[#F3E9DA] border border-[#D9A441]/30 p-6 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#D9A441] font-bold uppercase">
                    <span>{entry.date}</span>
                    <span>{entry.readTime}</span>
                  </div>
                  
                  <h3 className="font-serif text-lg font-medium text-[#211915] hover:text-[#6E1423] transition-colors cursor-pointer">
                    {entry.title}
                  </h3>
                  
                  <p className="text-[12.5px] leading-relaxed text-[#211915]/75 font-sans">
                    {entry.excerpt}
                  </p>
                </div>

                <button
                  onClick={() => alert(`Journal Entry: "${entry.title}" is currently fully inscribed inside our upcoming winter hard-copy catalog. Sign up to the Gazette below to receive a printed copy directly at your residence!`)}
                  className="flex items-center gap-1.5 text-[10px] tracking-widest font-mono font-bold text-[#6E1423] hover:text-[#0B4F4A] transition-all uppercase mt-6 cursor-pointer self-start"
                >
                  <span>INQUIRE PAPER CATALOG</span>
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 8. BRAND STORY TELLING STATEMENTS STRIP */}
      <section className="w-full bg-[#211915] text-[#F3E9DA] py-16 px-4 md:px-8 relative overflow-hidden border-t-2 border-[#D9A441]">
        {/* Background Subtle Watermark Lattice Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#D9A441_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-6 relative z-10">
          <Star className="w-6 h-6 text-[#D9A441] animate-spin" style={{ animationDuration: '10s' }} />
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl italic font-light leading-relaxed max-w-3xl">
            "We reject the cold, synthetic rush of modern chemical apothecary. We believe your morning cleansing is a ceremony, your home is a temple, and your body is the altar."
          </h2>
          <span className="text-[10px] tracking-[0.3em] font-mono font-bold text-[#D9A441] uppercase">
            — THE RANG & VEDA FOUNDERS CREED
          </span>
        </div>
      </section>

      {/* 9. GLOBAL BRAND FOOTER */}
      <Footer />

      {/* 10. PRODUCT DETAIL CABINET MODAL (Apothecary card detailed view) */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, q) => handleAddToCart(p, q)}
      />

      {/* 11. SHOPPING ALTAR BASKET CART DRAWER PANEL */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
