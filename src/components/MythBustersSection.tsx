import React from "react";
import { HelpCircle, AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react";
import { MYTH_BUSTERS } from "../data";

export default function MythBustersSection() {
  return (
    <section id="myths" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-2.5">
        <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
          Evidence vs Marketing
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-bold tracking-tight">
          Misconceptions in Natural & Vedic Cosmetics
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed">
          Separating pharmacological evidence from clean beauty dogmas and fear-based marketing claims.
        </p>
      </div>

      {/* Myth Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MYTH_BUSTERS.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xs hover:border-stone-400 transition-all group"
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase text-[#781D28] font-semibold px-2 py-0.5 rounded-full bg-[#781D28]/10 border border-[#781D28]/20 w-fit">
                Popular Misconception
              </span>
              <h3 className="font-serif text-base font-bold text-stone-900 leading-snug group-hover:text-[#781D28] transition-colors">
                "{item.myth}"
              </h3>
            </div>

            <div className="pt-3 border-t border-stone-200/80 flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#13382C] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#13382C]"></span>
                Scientific Reality: {item.verdict}
              </span>
              <p className="text-xs text-stone-600 leading-relaxed">
                {item.explanation}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
