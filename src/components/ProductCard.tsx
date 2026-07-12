/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Product } from "../types";
import { Star, ShoppingBag, Eye, Sparkles } from "lucide-react";

interface ProductCardProps {
  key?: any;
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  // Map category to a luxurious Sanscrit/Vedic ritual term
  const categoryRitualNameMap: Record<string, string> = {
    toothbrush: "DANTA VEDA · SACRED ORAL",
    toothpaste: "DANTA ELIXIR · ORAL REVERENCE",
    soap: "SNANA BLOCK · SACRED BATH",
    candle: "DIYA ABSOLUTE · ROOM SACRED"
  };

  return (
    <motion.div
      id={`product-card-${product.id}`}
      className="group bg-[#F3E9DA] border border-[#D9A441]/35 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full"
      whileHover={{ y: -6 }}
    >
      {/* Product Image Stage with decorative jaali lines and gold accents */}
      <div className="relative aspect-[4/5] bg-[#E8DEC9] overflow-hidden flex items-center justify-center p-6 border-b border-[#D9A441]/20">
        
        {/* Background Mandala Watermark - Fades on hover */}
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
          <svg className="w-48 h-48 text-[#6E1423]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="45" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="35" strokeWidth="0.5" strokeDasharray="2 2" />
            <circle cx="50" cy="50" r="25" strokeWidth="0.5" />
            <path d="M 50 5 L 50 95 M 5 50 L 95 50" strokeWidth="0.5" />
            <path d="M 18 18 L 82 82 M 18 82 L 82 18" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Product Image with ReferrerPolicy constraint */}
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="max-h-[85%] max-w-[85%] object-contain rounded-md transform group-hover:scale-105 transition-transform duration-700 mix-blend-multiply drop-shadow-xl"
        />

        {/* Floating Category Crest */}
        <div className="absolute top-4 left-4 bg-[#6E1423] text-[#F3E9DA] text-[8px] tracking-[0.2em] uppercase font-mono px-3 py-1.5 rounded-full border border-[#D9A441] shadow-md flex items-center gap-1.5 z-10">
          <Sparkles className="w-2.5 h-2.5 text-[#D9A441]" />
          <span>{categoryRitualNameMap[product.category]}</span>
        </div>

        {/* Floating Intensity Crest */}
        <div className="absolute bottom-4 left-4 bg-[#F3E9DA]/90 backdrop-blur-sm text-[#211915]/80 text-[8px] tracking-[0.15em] font-mono px-2.5 py-1 rounded-sm border border-[#D9A441]/20 z-10">
          INTENSITY: <span className="font-bold text-[#6E1423]">{product.scentProfile.intensity}</span>
        </div>

        {/* Action Overlay Hover buttons */}
        <div className="absolute inset-0 bg-[#211915]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
          <motion.button
            onClick={() => onViewDetails(product)}
            className="bg-[#F3E9DA] hover:bg-[#6E1423] text-[#211915] hover:text-[#F3E9DA] p-3 rounded-full shadow-lg transition-colors cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Read Apothecary Card"
          >
            <Eye className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            onClick={() => onAddToCart(product)}
            className="bg-[#D9A441] hover:bg-[#6E1423] text-[#211915] hover:text-[#F3E9DA] p-3 rounded-full shadow-lg transition-colors cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Add to Altar Basket"
          >
            <ShoppingBag className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Product Information Card details */}
      <div className="p-6 flex flex-col flex-grow justify-between gap-4">
        <div className="flex flex-col gap-2">
          {/* Rating */}
          <div className="flex justify-between items-center text-[11px] font-mono text-[#211915]/60 tracking-wider">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#D9A441] stroke-[#D9A441]" />
              <span className="font-bold text-[#211915]">{product.rating.toFixed(1)}</span>
              <span>({product.reviewsCount} reviews)</span>
            </div>
            <span>{product.scentProfile.primary}</span>
          </div>

          {/* Name & Tagline */}
          <h3 className="font-serif text-lg font-medium text-[#211915] leading-tight group-hover:text-[#6E1423] transition-colors cursor-pointer" onClick={() => onViewDetails(product)}>
            {product.name}
          </h3>
          <p className="text-[12px] text-[#211915]/70 italic font-serif leading-relaxed line-clamp-2">
            "{product.tagline}"
          </p>
        </div>

        {/* Price & Primary CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-[#D9A441]/15 mt-auto">
          <div className="flex flex-col">
            <span className="text-[9px] font-mono tracking-widest text-[#211915]/50 uppercase">OFFERING PRICE</span>
            <span className="text-[16px] font-mono font-bold text-[#6E1423]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          </div>

          <motion.button
            onClick={() => onAddToCart(product)}
            className="px-4 py-2 border border-[#6E1423] rounded-md text-[#6E1423] hover:bg-[#6E1423] hover:text-[#F3E9DA] text-[10px] tracking-[0.2em] font-mono font-bold uppercase transition-all duration-300 cursor-pointer"
            whileTap={{ scale: 0.97 }}
          >
            INVOKE TO BAG
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
