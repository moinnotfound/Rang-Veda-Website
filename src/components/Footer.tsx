import React from "react";
import { BookOpen, Scroll, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200/80 bg-white py-12 px-4 sm:px-6 lg:px-8 text-stone-600">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        {/* Brand & Mission Statement */}
        <div className="flex flex-col gap-1.5 max-w-md">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#781D28]"></span>
            <span className="font-serif text-base font-bold text-stone-900">
              Rang & Veda
            </span>
            <span className="text-[11px] font-mono text-stone-400">
              • Academic Compendium
            </span>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            An open educational directory dedicated to transparent cosmetic terminology, classical Vedic pharmacopeia, and evidence-based botanical science.
          </p>
        </div>

        {/* References */}
        <div className="flex flex-wrap gap-4 text-xs font-mono text-stone-500">
          <span>Charaka Samhita</span>
          <span>•</span>
          <span>Sushruta Samhita</span>
          <span>•</span>
          <span>Ashtanga Hridaya</span>
          <span>•</span>
          <span>INCI International</span>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-stone-100 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-stone-400">
        <p>© {new Date().getFullYear()} Rang & Veda. Non-commercial educational archive.</p>
        <p className="font-mono text-[11px]">Free of sponsored bias • 100% Academic & Botanical</p>
      </div>
    </footer>
  );
}
