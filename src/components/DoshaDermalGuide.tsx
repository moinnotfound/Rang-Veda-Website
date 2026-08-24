import React, { useState } from "react";
import { 
  Layers, 
  Wind, 
  Flame, 
  Droplet, 
  CheckCircle2, 
  XCircle, 
  Sparkles,
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { DOSHA_DERMAL_PROFILES } from "../data";
import { DoshaDermalProfile } from "../types";

export default function DoshaDermalGuide() {
  const [activeDosha, setActiveDosha] = useState<'Vata' | 'Pitta' | 'Kapha'>('Vata');

  const profile = DOSHA_DERMAL_PROFILES.find(p => p.dosha === activeDosha) || DOSHA_DERMAL_PROFILES[0];

  return (
    <section id="doshas" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-2.5">
        <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
          Twacha Prakriti
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-bold tracking-tight">
          The Tridosha Framework in Skin Biology
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed">
          Rather than classifying skin merely as "Dry" or "Oily", Vedic dermatology analyzes elemental bio-energetics to balance the stratum corneum without barrier stripping.
        </p>
      </div>

      {/* Dosha Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto w-full">
        {DOSHA_DERMAL_PROFILES.map((p) => {
          const isSelected = p.dosha === activeDosha;
          const activeColorClass = 
            p.dosha === "Vata" 
              ? "bg-[#254252] text-white border-[#254252]" 
              : p.dosha === "Pitta" 
              ? "bg-[#872B1B] text-white border-[#872B1B]" 
              : "bg-[#20442D] text-white border-[#20442D]";

          return (
            <button
              key={p.dosha}
              onClick={() => setActiveDosha(p.dosha)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center gap-1 text-center shadow-xs ${
                isSelected
                  ? `${activeColorClass} shadow-xs font-semibold`
                  : "bg-white text-stone-900 border-stone-200 hover:border-stone-400"
              }`}
            >
              <span className="font-serif text-lg font-bold">
                {p.dosha}
              </span>
              <span className={`text-[11px] font-mono ${isSelected ? "text-stone-100" : "text-stone-500"}`}>
                {p.elementalRoot}
              </span>
            </button>
          );
        })}
      </div>

      {/* Deep Dive Dosha Architecture Card */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col gap-6">
        
        {/* Header Summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-5">
          <div className="flex flex-col gap-1">
            <span className={`text-xs font-mono uppercase font-semibold ${
              activeDosha === "Vata" ? "text-[#254252]" : activeDosha === "Pitta" ? "text-[#872B1B]" : "text-[#20442D]"
            }`}>
              {profile.elementalRoot}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
              {profile.sanskritName} ({profile.dosha} Skin)
            </h3>
            <p className="text-xs text-stone-700 mt-0.5 max-w-xl font-medium">
              {profile.dermalManifestation}
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-3.5 max-w-xs shrink-0">
            <span className="text-[10px] font-mono text-stone-500 uppercase block mb-0.5 font-medium">
              Formulation Mandate:
            </span>
            <p className="text-xs text-stone-800 font-medium leading-snug">
              {profile.classicalRitualPrinciple}
            </p>
          </div>
        </div>

        {/* 3-Column Botanical & Formulation Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* 1. Prime Botanical Allies */}
          <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-4 flex flex-col gap-2.5 shadow-2xs">
            <span className="text-xs font-mono uppercase text-stone-700 border-b border-stone-200 pb-1.5 font-semibold">
              Prime Botanical Allies
            </span>
            <ul className="flex flex-col gap-2.5 text-xs">
              {profile.idealBotanicals.map((bot, idx) => (
                <li key={idx} className="flex flex-col gap-0.5">
                  <span className="font-semibold text-stone-900">
                    {bot.sanskrit} <span className="text-[#781D28] font-mono text-[11px] font-medium">({bot.botanical})</span>
                  </span>
                  <span className="text-stone-600 leading-snug">
                    {bot.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Optimal Classical Carrier Vehicles */}
          <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-4 flex flex-col gap-2.5 shadow-2xs">
            <span className="text-xs font-mono uppercase text-stone-700 border-b border-stone-200 pb-1.5 font-semibold">
              Recommended Carrier Vehicles
            </span>
            <ul className="flex flex-col gap-2 text-xs">
              {profile.optimalCarrierVehicles.map((car, idx) => (
                <li key={idx} className="flex items-start gap-2 text-stone-800 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#13382C] mt-1.5 shrink-0"></span>
                  <span>{car}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Ingredients to Avoid */}
          <div className="bg-amber-50/80 border border-amber-300 rounded-xl p-4 flex flex-col gap-2.5 shadow-2xs">
            <span className="text-xs font-mono uppercase text-amber-900 border-b border-amber-200 pb-1.5 font-semibold">
              Cosmetic Ingredients to Avoid
            </span>
            <ul className="flex flex-col gap-1.5 text-xs text-amber-950">
              {profile.ingredientsToAvoid.map((ing, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-800 text-[10px] mt-0.5 font-bold">✕</span>
                  <span className="font-medium">{ing}</span>
                </li>
              ))}
            </ul>

            <div className="mt-1 pt-2 border-t border-amber-200">
              <span className="text-[10px] font-mono uppercase text-amber-900 block mb-1 font-semibold">
                Common Triggers:
              </span>
              <div className="flex flex-wrap gap-1">
                {profile.imbalanceTriggers.map((trig, idx) => (
                  <span key={idx} className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-mono border border-amber-300 font-medium">
                    {trig}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
