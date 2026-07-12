/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { X, Star, Sparkles, Shield, Box, Globe, Flame, AlertCircle } from "lucide-react";
import { useState } from "react";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'ritual' | 'ingredients' | 'sourcing'>('ritual');

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, qty);
    setQty(1);
    onClose();
  };

  // Luxury simulated reviews
  const mockReviews = [
    { name: "Meera R.", rating: 5, date: "May 12, 2026", comment: "The aroma of this is purely celestial. It transforms my morning from an anxious rush into a peaceful communion. The packaging feels like a treasured heirloom." },
    { name: "Devendra K.", rating: 5, date: "June 28, 2026", comment: "The heavy wood and brass collar details are stunning. Absolutely worth the premium price tag. The scent lingers gently, grounding the breath perfectly." }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#211915]/80 backdrop-blur-md flex items-center justify-center p-4">
        {/* Modal Backdrop Close */}
        <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

        {/* Modal Body Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative bg-[#F3E9DA] border-2 border-[#D9A441] rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden flex flex-col md:flex-row z-10"
        >
          {/* Close Button */}
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 text-[#211915] hover:text-[#6E1423] bg-[#E8DEC9]/50 hover:bg-[#E8DEC9] p-2 rounded-full border border-[#D9A441]/20 transition-all z-30 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Big Product Photography Showcase */}
          <div className="w-full md:w-1/2 bg-[#E8DEC9] flex flex-col items-center justify-center p-8 border-b md:border-b-0 md:border-r border-[#D9A441]/20 relative min-h-[350px] md:min-h-0">
            {/* Background Mandala Watermark */}
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center">
              <svg className="w-80 h-80 text-[#6E1423]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                <circle cx="50" cy="50" r="45" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="35" strokeWidth="0.5" />
                <path d="M 50 5 L 50 95 M 5 50 L 95 50" strokeWidth="0.5" />
              </svg>
            </div>

            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-[320px] md:max-h-[420px] w-auto object-contain mix-blend-multiply drop-shadow-2xl hover:scale-105 transition-transform duration-500 z-10"
            />

            {/* Scent Profiles */}
            <div className="absolute bottom-6 inset-x-6 bg-[#F3E9DA]/90 backdrop-blur-sm border border-[#D9A441]/30 p-4 rounded-md flex justify-between gap-4 text-xs font-mono z-10">
              <div>
                <span className="text-[9px] text-[#211915]/50 block uppercase">PRIMARY ACCORD</span>
                <span className="font-bold text-[#6E1423]">{product.scentProfile.primary}</span>
              </div>
              <div>
                <span className="text-[9px] text-[#211915]/50 block uppercase">SECONDARY NOTE</span>
                <span className="font-bold text-[#0B4F4A]">{product.scentProfile.secondary}</span>
              </div>
              <div>
                <span className="text-[9px] text-[#211915]/50 block uppercase">OLFACTORY VOLUME</span>
                <span className="font-bold text-[#211915]">{product.scentProfile.intensity}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Apothecary Card Tabs */}
          <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-between overflow-y-auto">
            <div className="flex flex-col gap-6">
              {/* Star Rating & Category */}
              <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-mono text-[#D9A441] font-bold">
                <span>RANG & VEDA • APOTHECARY</span>
                <div className="flex items-center gap-1 text-[#211915]">
                  <Star className="w-3.5 h-3.5 fill-[#D9A441] stroke-[#D9A441]" />
                  <span>{product.rating}</span>
                </div>
              </div>

              {/* Title & Slogan */}
              <div>
                <h1 className="font-serif text-2xl md:text-3xl font-medium text-[#211915] leading-tight">
                  {product.name}
                </h1>
                <p className="text-[13px] text-[#6E1423] font-serif italic mt-1 font-medium">
                  "{product.tagline}"
                </p>
              </div>

              {/* Long Editorial description */}
              <p className="text-[13px] leading-relaxed text-[#211915]/80 font-sans">
                {product.description}
              </p>

              {/* Luxury tab section */}
              <div className="border border-[#D9A441]/25 rounded-md overflow-hidden bg-[#E8DEC9]/30">
                <div className="flex border-b border-[#D9A441]/25 bg-[#E8DEC9]/50 text-[10px] tracking-widest font-mono font-bold uppercase text-center">
                  <button
                    onClick={() => setActiveTab('ritual')}
                    className={`flex-1 py-3 px-2 cursor-pointer transition-all ${activeTab === 'ritual' ? 'bg-[#F3E9DA] text-[#6E1423] border-b-2 border-[#6E1423]' : 'text-[#211915]/60 hover:text-[#211915]'}`}
                  >
                    THE RITUAL
                  </button>
                  <button
                    onClick={() => setActiveTab('ingredients')}
                    className={`flex-1 py-3 px-2 cursor-pointer transition-all ${activeTab === 'ingredients' ? 'bg-[#F3E9DA] text-[#6E1423] border-b-2 border-[#6E1423]' : 'text-[#211915]/60 hover:text-[#211915]'}`}
                  >
                    INGREDIENTS
                  </button>
                  <button
                    onClick={() => setActiveTab('sourcing')}
                    className={`flex-1 py-3 px-2 cursor-pointer transition-all ${activeTab === 'sourcing' ? 'bg-[#F3E9DA] text-[#6E1423] border-b-2 border-[#6E1423]' : 'text-[#211915]/60 hover:text-[#211915]'}`}
                  >
                    ORIGIN & CRAFT
                  </button>
                </div>

                <div className="p-5 min-h-[160px] text-[13px] text-[#211915]/95 leading-relaxed font-sans">
                  {activeTab === 'ritual' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex gap-2 text-[#6E1423] items-center mb-1">
                        <Flame className="w-4 h-4 text-[#D9A441]" />
                        <span className="font-serif text-xs font-bold tracking-widest uppercase text-[#6E1423]">Sacred Snana Instruction</span>
                      </div>
                      <p className="italic font-serif">"{product.ritual}"</p>
                    </div>
                  )}

                  {activeTab === 'ingredients' && (
                    <ul className="grid grid-cols-1 gap-2.5">
                      {product.ingredients.map((ing, i) => (
                        <li key={i} className="flex gap-2 items-start text-xs font-mono">
                          <span className="text-[#D9A441] mt-0.5">•</span>
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === 'sourcing' && (
                    <div className="flex flex-col gap-4">
                      <div className="flex gap-4">
                        <div className="p-2 bg-[#E8DEC9] rounded border border-[#D9A441]/10 text-[#6E1423]">
                          <Globe className="w-5 h-5 text-[#0B4F4A]" />
                        </div>
                        <div>
                          <span className="text-[9px] text-[#211915]/50 block uppercase font-mono font-bold">ETHICAL GEOGRAPHY</span>
                          <p className="text-xs">{product.sourcing}</p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="p-2 bg-[#E8DEC9] rounded border border-[#D9A441]/10 text-[#6E1423]">
                          <Box className="w-5 h-5 text-[#6E1423]" />
                        </div>
                        <div>
                          <span className="text-[9px] text-[#211915]/50 block uppercase font-mono font-bold">CERE-PACKAGING</span>
                          <p className="text-xs">{product.packaging}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Safety/Guarantee Strip */}
              <div className="flex items-center gap-3 text-[10px] text-[#211915]/60 font-mono tracking-wider bg-[#0B4F4A]/5 border border-[#0B4F4A]/10 p-3 rounded-md">
                <Shield className="w-4 h-4 text-[#0B4F4A]" />
                <span>Zero Parabens · Zero Sulfates · classical Vedic purity validated by state botanists.</span>
              </div>
            </div>

            {/* Price & Cart Interface */}
            <div className="mt-8 pt-6 border-t border-[#D9A441]/25 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col text-center sm:text-left self-start sm:self-center">
                <span className="text-[9px] font-mono tracking-widest text-[#211915]/50 uppercase">RITUAL OFFERING</span>
                <span className="text-2xl font-mono font-bold text-[#6E1423]">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                {/* Quantity Control */}
                <div className="flex items-center border border-[#D9A441]/50 rounded-md bg-[#E8DEC9]/50 overflow-hidden font-mono">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-3.5 py-2.5 text-xs hover:bg-[#E8DEC9] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-bold text-[#211915]">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-3.5 py-2.5 text-xs hover:bg-[#E8DEC9] cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <motion.button
                  id="add-to-cart-modal-btn"
                  onClick={handleAdd}
                  className="flex-1 sm:flex-none px-8 py-3 bg-[#6E1423] hover:bg-[#0B4F4A] text-[#F3E9DA] border border-[#D9A441]/50 rounded-md text-[11px] tracking-[0.25em] font-mono font-bold uppercase shadow-md transition-colors cursor-pointer"
                  whileTap={{ scale: 0.97 }}
                >
                  ADD TO ALTAR BASKET
                </motion.button>
              </div>
            </div>

            {/* Luxury Review Section */}
            <div className="mt-8 border-t border-[#D9A441]/10 pt-6">
              <span className="text-[10px] tracking-widest font-mono text-[#211915]/50 uppercase block mb-4">REVERED CUSTOMER INQUIRIES</span>
              <div className="flex flex-col gap-4">
                {mockReviews.map((rev, idx) => (
                  <div key={idx} className="text-xs bg-[#E8DEC9]/10 p-3 rounded border border-[#D9A441]/10">
                    <div className="flex justify-between items-center mb-1.5 font-mono">
                      <span className="font-bold text-[#6E1423]">{rev.name}</span>
                      <span className="text-[10px] text-[#211915]/40">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#D9A441] mb-1">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    <p className="text-[#211915]/75 italic leading-relaxed">"{rev.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
