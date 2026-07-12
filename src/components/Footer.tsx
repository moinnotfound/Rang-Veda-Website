/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowRight, Instagram, ArrowUp } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#211915] text-[#F3E9DA] border-t-2 border-[#D9A441] pt-16 pb-8 px-4 md:px-8 relative overflow-hidden">
      {/* Background Subtle Jaali Watermark Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#D9A441_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        {/* Brand Mission Column */}
        <div className="flex flex-col gap-6 md:col-span-1">
          <span className="font-serif text-2xl tracking-[0.25em] text-[#D9A441]">
            RANG & VEDA
          </span>
          <p className="text-[12px] leading-relaxed text-[#F3E9DA]/70 font-sans">
            Treating the everyday hygiene of the body as the daily worship of the home altar. Our formulas fuse botanical potency with Vedic wisdom and high-end visual design.
          </p>
          <div className="flex items-center gap-4 text-[#D9A441] text-[10px] tracking-widest font-mono font-semibold uppercase mt-2">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> CRUELTY FREE
            </span>
            <span>•</span>
            <span>100% VEGAN</span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <span className="font-serif text-[11px] uppercase tracking-[0.25em] text-[#D9A441] font-semibold border-b border-[#D9A441]/20 pb-2">
            The Apothecary
          </span>
          <ul className="flex flex-col gap-3 text-[12px] text-[#F3E9DA]/70 font-sans tracking-wide">
            <li><a href="#shop-section" className="hover:text-[#D9A441] transition-colors">Ayodhya Cedar Toothbrush</a></li>
            <li><a href="#shop-section" className="hover:text-[#D9A441] transition-colors">Kailash Saffron Toothpaste</a></li>
            <li><a href="#shop-section" className="hover:text-[#D9A441] transition-colors">Kashi Sandalwood Soap</a></li>
            <li><a href="#shop-section" className="hover:text-[#D9A441] transition-colors">Haveli Jasmine Candle</a></li>
            <li><a href="#alchemist-section" className="hover:text-[#D9A441] transition-colors">Custom Ritual Builder</a></li>
          </ul>
        </div>

        {/* Brand Sourcing Credentials */}
        <div className="flex flex-col gap-4">
          <span className="font-serif text-[11px] uppercase tracking-[0.25em] text-[#D9A441] font-semibold border-b border-[#D9A441]/20 pb-2">
            Craft Partners
          </span>
          <p className="text-[12px] leading-relaxed text-[#F3E9DA]/70 font-sans">
            We actively support 12 craft co-operatives in rural India. Our brass containers are hand-cast in Moradabad, our wood is sustainably sourced from Himachal, and our organic oils are distilled in Karnataka and Tamil Nadu.
          </p>
        </div>

        {/* Newsletter / Gazette Sign Up Column */}
        <div className="flex flex-col gap-4 md:col-span-1">
          <span className="font-serif text-[11px] uppercase tracking-[0.25em] text-[#D9A441] font-semibold border-b border-[#D9A441]/20 pb-2">
            The Gazette
          </span>
          <p className="text-[12px] leading-relaxed text-[#F3E9DA]/70 font-sans">
            Inquire after our seasonal distillations, custom rituals, and private sales.
          </p>
          
          {subscribed ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#D9A441] text-[11px] font-mono tracking-wider font-semibold py-2"
            >
              ✓ Inscribed successfully to the Rang & Veda Gazette.
            </motion.div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex border-b border-[#D9A441]/45 mt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-[12px] py-2 w-full text-[#F3E9DA] placeholder-[#F3E9DA]/40 outline-none pr-2 font-sans"
              />
              <button 
                type="submit"
                className="text-[#D9A441] hover:text-white p-2 transition-colors flex items-center bg-transparent border-none cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="flex items-center gap-3 mt-4 text-[#F3E9DA]/50 hover:text-[#D9A441] transition-colors cursor-pointer">
            <Instagram className="w-4 h-4" />
            <span className="text-[10px] tracking-[0.15em] font-mono">@RANGANDVEDA</span>
          </div>
        </div>
      </div>

      {/* Decorative Border, Copyright & Scroll to Top */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#D9A441]/10 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div className="text-[11px] text-[#F3E9DA]/50 tracking-wider font-mono">
          © {new Date().getFullYear()} RANG & VEDA. ALL RIGHTS RESERVED. FOR THE MODERN ALTAR.
        </div>
        <div className="flex items-center gap-6 text-[10px] tracking-wider text-[#F3E9DA]/60 font-sans">
          <a href="#" className="hover:text-[#D9A441]">PRIVACY POLICY</a>
          <span>•</span>
          <a href="#" className="hover:text-[#D9A441]">TERMS OF SERVICE</a>
          <span>•</span>
          <a href="#" className="hover:text-[#D9A441]">SUSTAINABILITY CHARTER</a>
        </div>
        <button
          onClick={handleScrollTop}
          className="bg-[#D9A441] hover:bg-[#6E1423] text-[#211915] hover:text-[#F3E9DA] p-3 rounded-full transition-all duration-300 shadow-md flex items-center justify-center cursor-pointer group"
          title="Return to peak"
        >
          <ArrowUp className="w-4 h-4 group-hover:translate-y-[-2px] transition-transform" />
        </button>
      </div>
    </footer>
  );
}
