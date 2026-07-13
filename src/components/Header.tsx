/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ShoppingBag, Search, Sparkles, MapPin, Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onNavClick: (sectionId: string) => void;
}

export default function Header({ cartCount, onCartClick, onNavClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "The Collection", id: "shop-section" },
    { label: "Ritual Alchemist", id: "alchemist-section" },
    { label: "Photo Folder", id: "photo-folder-section" },
    { label: "Our Sourcing", id: "sourcing-section" },
    { label: "The Journal", id: "journal-section" }
  ];

  const handleNav = (id: string) => {
    onNavClick(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F3E9DA]/95 backdrop-blur-md border-b border-[#D9A441]/20">
      {/* Editorial Announcement Banner */}
      <div className="w-full bg-[#6E1423] text-[#F3E9DA] text-[10px] tracking-[0.25em] py-2 px-4 flex justify-between items-center overflow-hidden font-mono uppercase">
        <div className="flex items-center gap-2 animate-pulse">
          <Sparkles className="w-3 h-3 text-[#D9A441]" />
          <span>Vedic Cleansing Made Ceremonial</span>
        </div>
        <div className="hidden md:flex gap-8">
          <span>SHUDDH · PURE · ROOTED · LUXE</span>
          <span>•</span>
          <span>Sourced from Sacred Soils</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-[#D9A441]" />
          <span>Moradabad · Jodhpur · Kashmir</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        {/* Mobile Menu Toggle */}
        <button 
          id="mobile-menu-btn"
          className="md:hidden text-[#211915] p-1"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Elegant Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.2em] uppercase font-medium text-[#211915]/80">
          {navItems.slice(0, 3).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="hover:text-[#6E1423] hover:translate-y-[-1px] transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Luxury Brand Centered Logo */}
        <div className="flex flex-col items-center select-none text-center">
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex flex-col items-center bg-transparent border-none p-0 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <span className="font-serif text-2xl md:text-3xl font-medium tracking-[0.25em] text-[#6E1423] transition-colors group-hover:text-[#0B4F4A]">
              RANG & VEDA
            </span>
            <span className="text-[7px] tracking-[0.5em] text-[#D9A441] font-mono font-semibold mt-1 uppercase">
              Apothecary of the Altar
            </span>
          </motion.button>
        </div>

        {/* Right Nav & Utilities */}
        <div className="flex items-center gap-4 md:gap-8">
          <nav className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.2em] uppercase font-medium text-[#211915]/80">
            {navItems.slice(3).map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="hover:text-[#6E1423] hover:translate-y-[-1px] transition-all cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search Button (aesthetic) */}
          <button 
            id="search-btn"
            className="text-[#211915]/80 hover:text-[#6E1423] p-1 transition-colors cursor-pointer hidden sm:block"
            onClick={() => alert("Search functionality: Our whole four-product botanical ritual suite is displayed completely below for your simple devotion!")}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Cart Bag Icon with Elegant Gold Badge */}
          <motion.button
            id="cart-btn"
            onClick={onCartClick}
            className="relative p-2 text-[#211915] hover:text-[#6E1423] flex items-center gap-2 border border-[#D9A441]/30 rounded-full bg-[#F3E9DA] hover:bg-[#F3E9DA]/50 transition-colors cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-[10px] tracking-wider font-mono font-bold pr-1">
              BAG
            </span>
            {cartCount > 0 && (
              <motion.span
                id="cart-badge"
                key={cartCount}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-1 -right-1 bg-[#6E1423] text-[#F3E9DA] text-[9px] font-mono font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md border border-[#D9A441]"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <motion.div 
          id="mobile-drawer"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute inset-x-0 top-full bg-[#F3E9DA] border-b border-[#D9A441]/30 p-8 shadow-2xl flex flex-col gap-6 md:hidden"
        >
          <div className="flex justify-between items-center">
            <span className="text-[10px] tracking-widest font-mono text-[#D9A441] uppercase">Navigation Menu</span>
            <button 
              id="close-mobile-menu-btn"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#211915]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-col gap-4 text-sm tracking-widest uppercase font-serif font-medium text-[#211915]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="text-left py-2 border-b border-[#D9A441]/10 hover:text-[#6E1423] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 text-[10px] tracking-wider text-center text-[#211915]/60 font-mono">
            <span>Free Express Shipping PAN-India</span>
            <span>Support: bespoke@rangandveda.com</span>
          </div>
        </motion.div>
      )}
    </header>
  );
}
