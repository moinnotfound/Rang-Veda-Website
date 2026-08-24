import React, { useState } from "react";
import { 
  FlaskConical, 
  Flame, 
  Droplet, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ShieldCheck,
  ChevronRight,
  BookOpen
} from "lucide-react";
import { CLASSICAL_PROCESSES } from "../data";
import { ClassicalProcess } from "../types";

export default function VedicProcesses() {
  const [activeProcessId, setActiveProcessId] = useState<string>(CLASSICAL_PROCESSES[0].id);

  const activeProcess = CLASSICAL_PROCESSES.find(p => p.id === activeProcessId) || CLASSICAL_PROCESSES[0];

  return (
    <section id="processes" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-2.5">
        <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
          Samskara Vidhi
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-bold tracking-tight">
          Classical Extraction & Processing Sciences
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed">
          Vedic cosmetics rely on rigorous classical pharmaceutical transformations (Samskara) to break down lipid barriers and maximize phyto-bioavailability without petroleum bases.
        </p>
      </div>

      {/* Process Selection Tab Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {CLASSICAL_PROCESSES.map((proc) => {
          const isSelected = proc.id === activeProcessId;
          return (
            <button
              key={proc.id}
              onClick={() => setActiveProcessId(proc.id)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                isSelected
                  ? "bg-[#13382C] text-white border-[#13382C] shadow-xs"
                  : "bg-white text-stone-900 border-stone-200 hover:border-stone-400"
              }`}
            >
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider block ${isSelected ? "text-emerald-300 font-medium" : "text-stone-500"}`}>
                  {proc.category}
                </span>
                <h3 className="font-serif text-sm font-bold mt-0.5 leading-snug">
                  {proc.englishTitle}
                </h3>
              </div>
              <span className={`text-xs ${isSelected ? "text-stone-200" : "text-stone-500"}`}>
                {proc.sanskritName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Process Deep Dive */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col gap-7">
        
        {/* Title & Treatise Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-5">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-mono text-[#13382C] uppercase font-semibold">
              {activeProcess.category} • {activeProcess.classicalReference}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
              {activeProcess.englishTitle} ({activeProcess.sanskritName})
            </h3>
          </div>

          <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-3.5 max-w-md">
            <span className="text-[10px] font-mono text-stone-500 uppercase block mb-0.5 font-medium">
              Scientific Objective:
            </span>
            <p className="text-xs text-stone-800 font-medium leading-relaxed">
              {activeProcess.objective}
            </p>
          </div>
        </div>

        {/* Multi-Stage Visual Timeline */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-semibold">
            Methodological Sequence of Samskara
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {activeProcess.stages.map((stage) => (
              <div 
                key={stage.stageNumber}
                className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-4 flex flex-col justify-between gap-3 shadow-2xs"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="w-6 h-6 rounded-full bg-[#13382C] text-white font-mono text-xs font-semibold flex items-center justify-center shadow-2xs">
                    {stage.stageNumber}
                  </span>
                  <h5 className="font-serif text-xs font-bold text-stone-900">
                    {stage.title}
                  </h5>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-200">
                  <span className="text-[10px] font-mono uppercase text-stone-500 block mb-0.5 font-medium">
                    Biochemical Outcome:
                  </span>
                  <p className="text-[11px] text-stone-900 font-semibold leading-tight">
                    {stage.biochemicalOutcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contrast Grid: Classical vs Modern Fast Emulsions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
          
          {/* Modern Emulsion Contrast */}
          <div className="lg:col-span-7 bg-amber-50/80 border border-amber-300 rounded-xl p-5 flex flex-col gap-1.5">
            <span className="text-xs font-mono uppercase text-amber-900 font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              Modern Fast-Manufacturing Contrast:
            </span>
            <p className="text-xs text-amber-950 leading-relaxed font-medium">
              {activeProcess.modernEmulsionContrast}
            </p>
          </div>

          {/* Pharmacopeia Integrity Markers */}
          <div className="lg:col-span-5 bg-[#FAF8F5] border border-stone-200 rounded-xl p-5 flex flex-col gap-2">
            <span className="text-xs font-mono uppercase text-[#13382C] font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#13382C]"></span>
              Classical Verification Markers:
            </span>
            <ul className="flex flex-col gap-1.5 text-xs text-stone-800">
              {activeProcess.integrityMarkers.map((marker, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#13382C] shrink-0 mt-0.5" />
                  <span className="font-medium">{marker}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

    </section>
  );
}
