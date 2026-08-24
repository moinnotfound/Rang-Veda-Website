/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LexiconBrowser from "./components/LexiconBrowser";
import VedicProcesses from "./components/VedicProcesses";
import GreenwashingGuide from "./components/GreenwashingGuide";
import DoshaDermalGuide from "./components/DoshaDermalGuide";
import IngredientDecoder from "./components/IngredientDecoder";
import MythBustersSection from "./components/MythBustersSection";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("lexicon");
  const [globalSearchTerm, setGlobalSearchTerm] = useState<string>("");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearchChange = (val: string) => {
    setGlobalSearchTerm(val);
    if (val && activeSection !== "lexicon") {
      setActiveSection("lexicon");
      const element = document.getElementById("lexicon");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 font-sans selection:bg-stone-900 selection:text-[#FAF8F5]">
      
      {/* 1. MINIMAL HEADER */}
      <Header
        activeSection={activeSection}
        onNavigate={scrollToSection}
        searchTerm={globalSearchTerm}
        onSearchChange={handleSearchChange}
      />

      {/* 2. MINIMAL EDITORIAL HERO SECTION */}
      <section className="relative w-full border-b border-stone-200/80 pt-16 pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">
          
          {/* Subtle Classification Tag with contrast accent */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#781D28]/10 border border-[#781D28]/25 text-[#781D28] text-xs font-mono font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#781D28]"></span>
            <span>Vedic Pharmacopeia & Modern Cosmetic Science</span>
          </div>

          {/* Main Title & Minimal Subtitle */}
          <div className="flex flex-col gap-3">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 leading-[1.18]">
              Natural & Vedic Terms in Modern Cosmetics
            </h1>
            <p className="text-base sm:text-lg text-stone-600 font-normal max-w-2xl mx-auto leading-relaxed">
              An open educational compendium decoding Sanskrit botanical terminology, classical extraction methods (Samskara), and truth in cosmetic ingredient labeling.
            </p>
          </div>

          {/* Clean Quick Actions with contrast colors */}
          <div className="flex flex-wrap justify-center items-center gap-2.5 pt-2">
            <button
              onClick={() => scrollToSection("lexicon")}
              className="px-4 py-2 bg-[#781D28] hover:bg-[#621620] text-white rounded-lg text-xs font-medium transition-colors cursor-pointer shadow-xs"
            >
              Browse Botanical Entries
            </button>
            <button
              onClick={() => scrollToSection("decoder")}
              className="px-4 py-2 bg-white hover:bg-stone-50 text-stone-800 rounded-lg text-xs font-medium border border-stone-300 hover:border-stone-400 transition-colors cursor-pointer shadow-xs"
            >
              AI Label Decoder
            </button>
            <button
              onClick={() => scrollToSection("greenwashing")}
              className="px-4 py-2 bg-white hover:bg-stone-50 text-stone-800 rounded-lg text-xs font-medium border border-stone-300 hover:border-stone-400 transition-colors cursor-pointer shadow-xs"
            >
              Greenwashing Truth Guide
            </button>
          </div>

          {/* Minimal Key Numbers Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl pt-8 mt-2 border-t border-stone-200/60 text-center">
            <div className="flex flex-col items-center">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#781D28]">
                12+
              </span>
              <span className="text-[11px] text-stone-500 font-medium uppercase tracking-wider mt-0.5">
                Vedic Botanicals
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#13382C]">
                04
              </span>
              <span className="text-[11px] text-stone-500 font-medium uppercase tracking-wider mt-0.5">
                Extraction Methods
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                100%
              </span>
              <span className="text-[11px] text-stone-500 font-medium uppercase tracking-wider mt-0.5">
                Treatise Grounded
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                0%
              </span>
              <span className="text-[11px] text-stone-500 font-medium uppercase tracking-wider mt-0.5">
                Commercial Bias
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. BOTANICAL LEXICON COMPENDIUM */}
      <LexiconBrowser 
        searchTerm={globalSearchTerm}
        onSearchChange={handleSearchChange}
      />

      {/* 4. INTERACTIVE AI INGREDIENT & LABEL DECODER */}
      <div className="border-t border-stone-200/80 bg-white/40">
        <IngredientDecoder />
      </div>

      {/* 5. CLASSICAL EXTRACTION & SAMSKARA SCIENCES */}
      <div className="border-t border-stone-200/80">
        <VedicProcesses />
      </div>

      {/* 6. TRUTH IN LABELING & GREENWASHING GUIDE */}
      <div className="border-t border-stone-200/80 bg-white/40">
        <GreenwashingGuide />
      </div>

      {/* 7. DERMAL DOSHAS & CUTANEOUS BIOLOGY */}
      <div className="border-t border-stone-200/80">
        <DoshaDermalGuide />
      </div>

      {/* 8. MYTH VS FACT IN NATURAL COSMETICS */}
      <div className="border-t border-stone-200/80 bg-white/40">
        <MythBustersSection />
      </div>

      {/* 9. ACADEMIC & SCRIPTURAL FOOTER */}
      <Footer />

    </div>
  );
}
