import React, { useState } from "react";
import { 
  ShieldAlert, 
  AlertOctagon, 
  CheckSquare, 
  HelpCircle, 
  ArrowRight, 
  Eye, 
  FileSearch,
  Sparkles
} from "lucide-react";
import { GREENWASHING_DECONSTRUCTIONS } from "../data";

export default function GreenwashingGuide() {
  const [selectedDeconstruction, setSelectedDeconstruction] = useState<string>(GREENWASHING_DECONSTRUCTIONS[0].id);

  const activeItem = GREENWASHING_DECONSTRUCTIONS.find(i => i.id === selectedDeconstruction) || GREENWASHING_DECONSTRUCTIONS[0];

  const labelChecklist = [
    {
      rule: "1. Inspect the First 5 Ingredients (The Base)",
      explanation: "Active herbs should be in the top 3-5 ingredients. If the formula begins with Aqua + Light Liquid Paraffin (Mineral Oil) + Dimethicone, the herbs are token micro-doses (<0.1%)."
    },
    {
      rule: "2. Demand Full Botanical Latin Binomials (INCI)",
      explanation: "Legitimate formulations list both the Sanskrit & Latin name (e.g. 'Crocus Sativus Stigma Extract', not just 'Saffron extract blend')."
    },
    {
      rule: "3. Check for Artificial Food & Cosmetic Dyes",
      explanation: "Look out for Tartrazine, Sunset Yellow (CI 15985), or Brilliant Blue (CI 42090) used to fake vibrant herb colors (Turmeric, Saffron, Neem)."
    },
    {
      rule: "4. Differentiate 'Ayurvedic Medicine' vs 'Cosmetic'",
      explanation: "Classical Ayurvedic medicines cite the specific classical treatise (e.g. Sharangadhara Samhita) and undergo classical lipid decoction, not standard chemical emulsification."
    },
    {
      rule: "5. Watch Out for Masking Synthetic Fragrance",
      explanation: "Real Vedic botanicals (Neem, Ghee, Sesame, Vetiver) carry earthy, herbal aromas. If a product smells like sweet synthetic perfume, aromachemicals have replaced true extracts."
    }
  ];

  return (
    <section id="greenwashing" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-2.5">
        <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
          Consumer Integrity
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-bold tracking-tight">
          Deconstructing Cosmetic Greenwashing
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed">
          How commercial cosmetic formulations exploit sacred Vedic terms while relying on petroleum derivatives, synthetic surfactants, and artificial dyes.
        </p>
      </div>

      {/* Case Study Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {GREENWASHING_DECONSTRUCTIONS.map((item) => {
          const isSelected = item.id === selectedDeconstruction;
          return (
            <button
              key={item.id}
              onClick={() => setSelectedDeconstruction(item.id)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                isSelected
                  ? "bg-[#781D28] text-white border-[#781D28] shadow-xs"
                  : "bg-white text-stone-900 border-stone-200 hover:border-stone-400"
              }`}
            >
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider block ${isSelected ? "text-stone-200 font-semibold" : "text-stone-500"}`}>
                  Case Study #{item.id.replace("gw-", "0")}
                </span>
                <h3 className="font-serif text-xs sm:text-sm font-bold mt-0.5 leading-snug line-clamp-2">
                  {item.commonMarketingClaim}
                </h3>
              </div>
              <span className={`text-[11px] font-medium ${isSelected ? "text-white" : "text-[#781D28]"}`}>
                Deconstruct Anatomy →
              </span>
            </button>
          );
        })}
      </div>

      {/* Deconstruction Detail Box */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        
        {/* Left: Commercial Formulation & Hidden Synthetics */}
        <div className="lg:col-span-6 flex flex-col gap-4 border-b lg:border-b-0 lg:border-r border-stone-200 pb-6 lg:pb-0 lg:pr-8">
          
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono uppercase text-[#781D28] font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#781D28]"></span>
              Commercial Marketing Claim
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
              {activeItem.commonMarketingClaim}
            </h3>
          </div>

          {/* Actual Formulation Breakdown */}
          <div className="bg-amber-50/80 border border-amber-300 rounded-xl p-4 flex flex-col gap-1.5">
            <span className="text-[11px] font-mono text-amber-900 font-semibold uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              Commercial Ingredient Reality:
            </span>
            <p className="text-xs text-amber-950 leading-relaxed font-medium">
              {activeItem.actualCommercialFormulation}
            </p>
          </div>

          {/* Hidden Fillers List */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-mono uppercase text-stone-600 font-semibold">
              Typical Hidden Fillers:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeItem.hiddenSyntheticsOrFillers.map((filler, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-800 text-xs font-mono border border-stone-200 font-medium"
                >
                  {filler}
                </span>
              ))}
            </div>
          </div>

          {/* Skin Barrier Risk */}
          <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-3.5 flex flex-col gap-1">
            <span className="text-[10px] font-mono uppercase text-stone-500 font-medium">
              Skin Barrier Physiological Impact:
            </span>
            <p className="text-xs text-stone-800 font-medium leading-snug">
              {activeItem.riskToSkinBarrier}
            </p>
          </div>

        </div>

        {/* Right: The Authentic Vedic Standard */}
        <div className="lg:col-span-6 flex flex-col gap-4 justify-between">
          
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase text-[#13382C] font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#13382C]"></span>
                Classical Pharmacopeia Benchmark
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                Authentic Formulation Standard
              </h4>
            </div>

            {/* Classical Standard Description */}
            <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-4 flex flex-col gap-1.5">
              <span className="text-[11px] font-mono text-[#13382C] font-semibold uppercase">
                What Classical Treatises Actually Mandate:
              </span>
              <p className="text-xs text-stone-700 leading-relaxed">
                {activeItem.authenticVedicStandard}
              </p>
            </div>

            {/* How to Decode on INCI */}
            <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col gap-1 shadow-2xs">
              <span className="text-[11px] font-mono uppercase text-stone-600 font-semibold">
                How to verify on INCI labels:
              </span>
              <p className="text-xs text-stone-900 font-medium leading-relaxed">
                {activeItem.howToDecodeOnLabel}
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* 5-POINT CONSUMER LABEL READING CHECKLIST */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-5 shadow-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-mono uppercase text-[#781D28] font-semibold">
            Consumer Field Rules
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
            5 Principles for Reading Modern Cosmetic Labels
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {labelChecklist.map((item, idx) => (
            <div 
              key={idx}
              className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-4 flex flex-col gap-1.5 shadow-2xs hover:border-stone-300 transition-colors"
            >
              <span className="text-xs font-bold text-stone-900 leading-snug">
                {item.rule}
              </span>
              <p className="text-xs text-stone-600 leading-relaxed">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
