import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Sparkles, 
  FlaskConical, 
  ShieldAlert, 
  Info, 
  CheckCircle2, 
  Flame, 
  Droplet, 
  Tag, 
  X,
  ExternalLink,
  Search,
  BookMarked,
  ArrowRight
} from "lucide-react";
import { VEDIC_TERMS_DATABASE } from "../data";
import { VedicTerm } from "../types";

interface LexiconBrowserProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

export default function LexiconBrowser({ searchTerm, onSearchChange }: LexiconBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [activeModalTerm, setActiveModalTerm] = useState<VedicTerm | null>(null);

  const categories: { id: string; label: string }[] = [
    { id: "ALL", label: "All Botanicals" },
    { id: "Varnya", label: "Varnya (Radiance & Pigmentation)" },
    { id: "Twachya", label: "Twachya (Skin Barrier)" },
    { id: "Rasayana", label: "Rasayana (Cellular Longevity)" },
    { id: "Mukhadushikahara", label: "Mukhadushikahara (Acne & Sebum)" },
    { id: "ClassicalCarrier", label: "Carriers & Ghee" },
  ];

  // Filtered terms
  const filteredTerms = VEDIC_TERMS_DATABASE.filter((term) => {
    const matchesCategory = selectedCategory === "ALL" || term.category === selectedCategory;
    const matchesSearch = 
      term.sanskritName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.botanicalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.modernCosmeticComparison.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.primaryPhytoactives.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="lexicon" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* Section Minimal Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-2.5">
        <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
          Pharmacological Directory
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-bold tracking-tight">
          Botanical Lexicon & Modern Analogs
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed">
          Explore Sanskrit botanical designations, Latin binomials (INCI), biochemical mechanisms, and authenticity benchmarks for clean formulation.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 pb-2">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                isSelected
                  ? "bg-[#781D28] text-white border-[#781D28] shadow-xs font-semibold"
                  : "bg-white text-stone-700 border-stone-200 hover:border-stone-400 hover:text-stone-950"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid of Clean Botanical Cards */}
      {filteredTerms.length === 0 ? (
        <div className="text-center py-16 bg-white border border-stone-200 rounded-xl p-8 flex flex-col items-center gap-3">
          <BookMarked className="w-8 h-8 text-stone-400" />
          <h3 className="font-serif text-lg font-semibold text-stone-900">No Botanical Entries Found</h3>
          <p className="text-xs text-stone-500 max-w-sm">
            Try searching by common name (e.g. Saffron, Bakuchiol, Turmeric, Gotu Kola, Licorice) or reset filters.
          </p>
          <button
            onClick={() => {
              onSearchChange("");
              setSelectedCategory("ALL");
            }}
            className="mt-1 px-4 py-2 bg-[#781D28] text-white rounded-lg text-xs font-medium cursor-pointer shadow-xs hover:bg-[#621620]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTerms.map((term) => (
            <div
              key={term.id}
              className="bg-white border border-stone-200 hover:border-stone-400 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all shadow-xs hover:shadow-md group"
            >
              {/* Category Badge */}
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#781D28]/10 text-[#781D28] border border-[#781D28]/20">
                  {term.categoryLabel.split(" ")[0]}
                </span>
                <span className="text-[10px] font-mono text-stone-400 uppercase">
                  Classical Monograph
                </span>
              </div>

              {/* Title & Taxonomy */}
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-xl font-bold text-stone-900 leading-tight group-hover:text-[#781D28] transition-colors">
                  {term.sanskritName}
                </h3>
                <span className="font-mono text-xs text-[#781D28] font-semibold">
                  {term.botanicalName}
                </span>
                <span className="text-xs text-stone-600 font-medium">
                  Common: <strong className="text-stone-800 font-semibold">{term.commonName}</strong>
                </span>
              </div>

              {/* Modern Equivalent Hook */}
              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-stone-200/80 flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-stone-500 tracking-wider">
                  Modern Cosmetic Equivalent:
                </span>
                <p className="text-xs text-stone-800 font-medium leading-snug">
                  {term.modernCosmeticComparison}
                </p>
              </div>

              {/* Phytoactive Molecules */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-mono uppercase text-stone-400">
                  Key Biomolecules:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {term.primaryPhytoactives.slice(0, 3).map((act, i) => (
                    <span 
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-stone-100 text-stone-800 font-medium border border-stone-200/60"
                    >
                      {act}
                    </span>
                  ))}
                  {term.primaryPhytoactives.length > 3 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono text-stone-400">
                      +{term.primaryPhytoactives.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button to Open Full Dossier */}
              <button
                onClick={() => setActiveModalTerm(term)}
                className="w-full py-2 px-3 bg-stone-50 hover:bg-[#781D28] hover:text-white text-stone-800 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5 border border-stone-200 hover:border-[#781D28] cursor-pointer"
              >
                <span>View Full Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* FULL BOTANICAL DOSSIER MODAL */}
      <AnimatePresence>
        {activeModalTerm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="bg-white border border-stone-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-xl flex flex-col gap-6 relative text-stone-900"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalTerm(null)}
                className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex flex-col gap-1 border-b border-stone-200 pb-4 pr-8">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#781D28]/10 border border-[#781D28]/25 text-[#781D28] text-[11px] font-mono rounded-full font-semibold">
                    {activeModalTerm.categoryLabel}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                  {activeModalTerm.sanskritName}
                </h3>
                <span className="font-mono text-xs text-[#781D28] font-bold">
                  INCI: {activeModalTerm.botanicalName}
                </span>
                <span className="text-xs text-stone-500 font-medium">
                  Treatise Reference: {activeModalTerm.classicalTreatise}
                </span>
              </div>

              {/* Dravyaguna Energetics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FAF8F5] border border-stone-200 rounded-xl p-3.5 text-xs">
                <div className="p-2 bg-white rounded-lg border border-stone-200/70">
                  <span className="font-mono text-[10px] text-stone-500 uppercase block font-medium">Rasa (Taste)</span>
                  <span className="font-medium text-stone-900 mt-0.5 block">{activeModalTerm.energetics.rasa}</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-stone-200/70">
                  <span className="font-mono text-[10px] text-stone-500 uppercase block font-medium">Virya (Potency)</span>
                  <span className="font-semibold text-[#781D28] mt-0.5 block">{activeModalTerm.energetics.virya}</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-stone-200/70">
                  <span className="font-mono text-[10px] text-stone-500 uppercase block font-medium">Vipaka (Post-Digestive)</span>
                  <span className="font-medium text-stone-900 mt-0.5 block">{activeModalTerm.energetics.vipaka}</span>
                </div>
                <div className="p-2 bg-white rounded-lg border border-stone-200/70">
                  <span className="font-mono text-[10px] text-stone-500 uppercase block font-medium">Dosha Karma</span>
                  <span className="font-semibold text-[#13382C] mt-0.5 block">{activeModalTerm.energetics.doshaKarma}</span>
                </div>
              </div>

              {/* Dermal Mechanisms & Biochemical Action */}
              <div className="flex flex-col gap-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-semibold">
                  Cellular & Dermal Mechanisms
                </h4>
                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {activeModalTerm.dermalMechanisms.map((mech, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#781D28] mt-2 shrink-0"></span>
                      <span>{mech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Classical Preparation & Greenwashing Alert */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Classical Preparation */}
                <div className="p-4 bg-[#FAF8F5] border border-stone-200 rounded-xl flex flex-col gap-1.5">
                  <span className="text-[11px] font-mono text-[#13382C] font-semibold uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#13382C]"></span>
                    Authentic Preparation Method
                  </span>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    {activeModalTerm.classicalPreparationMethod}
                  </p>
                </div>

                {/* Greenwashing Alert */}
                <div className="p-4 bg-amber-50/80 border border-amber-300 rounded-xl flex flex-col gap-1.5">
                  <span className="text-[11px] font-mono text-amber-900 font-semibold uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                    Greenwashing & Dilution Alert
                  </span>
                  <p className="text-xs text-amber-950 leading-relaxed font-medium">
                    {activeModalTerm.greenwashingAlert}
                  </p>
                </div>

              </div>

              {/* Consumer Label Reading Guide */}
              <div className="p-4 bg-white border border-stone-200 rounded-xl flex flex-col gap-1 shadow-2xs">
                <span className="text-[11px] font-mono text-stone-600 uppercase font-semibold">
                  How to verify on INCI ingredient lists:
                </span>
                <p className="text-xs text-stone-900 font-medium leading-relaxed">
                  {activeModalTerm.labelReadingGuide}
                </p>
              </div>

              {/* Modal Footer CTA */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setActiveModalTerm(null)}
                  className="px-5 py-2 bg-[#781D28] hover:bg-[#621620] text-white text-xs font-medium rounded-lg transition-colors cursor-pointer shadow-xs"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
