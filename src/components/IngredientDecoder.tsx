import React, { useState } from "react";
import { 
  Sparkles, 
  Search, 
  FlaskConical, 
  ShieldAlert, 
  CheckCircle2, 
  RefreshCw, 
  FileText, 
  HelpCircle, 
  Layers,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { IngredientAnalysisResult } from "../types";

export default function IngredientDecoder() {
  const [inputText, setInputText] = useState<string>("");
  const [focusArea, setFocusArea] = useState<string>("General cosmetic awareness & ingredient breakdown");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<IngredientAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const samplePresets = [
    {
      title: "Commercial 'Kumkumadi Oil'",
      text: "Light Liquid Paraffin (Mineral Oil), Isopropyl Myristate, Sesamum Indicum (Sesame) Seed Oil (1%), Crocus Sativus (Saffron) Stigma Extract (0.01%), Sandalwood Fragrance (Parfum), BHT, CI 15985 (Sunset Yellow Dye)."
    },
    {
      title: "Classical Kumkumadi Tailam",
      text: "Crocus Sativus (Kumkuma) Stigma, Santalum Album (Chandana) Heartwood, Rubia Cordifolia (Manjistha) Root, Glycyrrhiza Glabra (Yashtimadhu) Root, Vetiveria Zizanoides (Ushira) Root, Ficus Benghalensis, Nelumbo Nucifera, Prunus Cerasoides, Goat Milk (Aja Kshira), Processed in Cold-Pressed Cured Sesame Oil (Tila Taila)."
    },
    {
      title: "Bakuchiol Face Serum",
      text: "Caprylic/Capric Triglyceride, Squalane, Bakuchiol (99% pure Psoralea corylifolia isolate 1.0%), Centella Asiatica Extract, Tocopherol (Vitamin E), Withania Somnifera (Ashwagandha) Root Extract."
    },
    {
      title: "Neem & Tea Tree Face Wash",
      text: "Aqua (Water), Sodium Laureth Sulfate (SLES), Cocamidopropyl Betaine, Glycerin, Azadirachta Indica (Neem) Leaf Extract (0.05%), Melaleuca Alternifolia (Tea Tree) Leaf Oil, Fragrance, Methylchloroisothiazolinone, CI 19140, CI 42090."
    }
  ];

  const handleAnalyze = async (overrideText?: string) => {
    const textToAnalyze = overrideText || inputText;
    if (!textToAnalyze.trim()) return;

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/analyze-ingredient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredientInput: textToAnalyze,
          focusArea: focusArea
        })
      });

      if (!res.ok) {
        throw new Error(`Server returned error: ${res.statusText}`);
      }

      const data: IngredientAnalysisResult = await res.json();
      setAnalysisResult(data);
    } catch (err: any) {
      console.error("Decoding error:", err);
      setErrorMsg(err.message || "Failed to analyze formulation text.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyPreset = (presetText: string) => {
    setInputText(presetText);
    handleAnalyze(presetText);
  };

  return (
    <section id="decoder" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col gap-8">
      
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-2.5">
        <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
          Intelligent Formulation Analysis
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-bold tracking-tight">
          AI Ingredient & Label Decoder
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed">
          Paste any cosmetic INCI list, botanical claim, or formula to verify authenticity, check carrier bases, identify greenwashing risks, and cross-reference classical treatises.
        </p>
      </div>

      {/* Input Card */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col gap-6">
        
        {/* Presets */}
        <div className="flex flex-col gap-2">
          <span className="text-xs text-stone-500 font-medium">
            Test with benchmark formulations:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {samplePresets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleApplyPreset(preset.text)}
                className="p-3 bg-stone-50 hover:bg-stone-100 hover:border-stone-300 text-stone-800 rounded-lg border border-stone-200 text-left text-xs transition-all cursor-pointer group"
              >
                <span className="block text-[10px] font-mono text-stone-400 uppercase mb-0.5">
                  Sample {idx + 1}
                </span>
                <span className="font-medium text-stone-900 line-clamp-1">{preset.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Area */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-stone-700">
            Paste Cosmetic INCI Ingredients or Product Claim:
          </label>
          <textarea
            rows={4}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g. Aqua, Sesamum Indicum Seed Oil, Crocus Sativus Stigma Extract, Bakuchiol 1%, Santalum Album Oil, Dimethicone, Phenoxyethanol..."
            className="w-full p-3.5 rounded-xl bg-stone-50/70 border border-stone-200 text-stone-900 font-mono text-xs focus:outline-none focus:border-stone-400 focus:bg-white transition-all placeholder-stone-400"
          ></textarea>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 border-t border-stone-100">
          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-600 font-medium">Perspective:</span>
            <select
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
              className="text-xs bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-stone-800 focus:outline-none focus:border-[#781D28] cursor-pointer shadow-2xs font-medium"
            >
              <option value="General cosmetic awareness & ingredient breakdown">General Cosmetic Analysis</option>
              <option value="Greenwashing & Mineral Oil Detection">Greenwashing & Carrier Audit</option>
              <option value="Dermal Dosha Compatibility (Vata/Pitta/Kapha)">Tridosha Skin Compatibility</option>
              <option value="Classical Pharmacopeia (Charaka/Sushruta) Verification">Treatise Verification</option>
            </select>
          </div>

          <button
            onClick={() => handleAnalyze()}
            disabled={isLoading || !inputText.trim()}
            className="px-5 py-2.5 bg-[#781D28] hover:bg-[#621620] disabled:bg-stone-300 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Analyzing formulation...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Decode Formulation</span>
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
            {errorMsg}
          </div>
        )}

      </div>

      {/* Analysis Results Dossier */}
      {analysisResult && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-7 animate-in fade-in duration-300">
          
          {/* Header & Authenticity Score Badge */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-mono text-[#781D28] uppercase tracking-wider font-semibold">
                Decoded Dossier
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                {analysisResult.summaryTitle}
              </h3>
              <span className="text-xs text-stone-600">
                Classical Reference: <span className="font-medium text-stone-900">{analysisResult.classicalReference}</span>
              </span>
            </div>

            {/* Authenticity Gauge */}
            <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl px-4 py-3 flex items-center gap-3 shrink-0">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono uppercase text-stone-500 font-medium">
                  Authenticity
                </span>
                <span className="font-serif text-2xl font-bold text-stone-900">
                  {analysisResult.authenticityScore}/100
                </span>
              </div>
              <span className={`px-3 py-1 rounded-md text-xs font-mono font-semibold ${
                analysisResult.authenticityScore >= 75
                  ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                  : analysisResult.authenticityScore >= 50
                  ? "bg-amber-100 text-amber-900 border border-amber-300"
                  : "bg-red-100 text-red-900 border border-red-300"
              }`}>
                {analysisResult.authenticityScore >= 75 ? "High Authenticity" : analysisResult.authenticityScore >= 50 ? "Moderate Dilution" : "High Greenwash"}
              </span>
            </div>
          </div>

          {/* Decoded Vedic Botanical Components */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-semibold">
              Decoded Botanical Components
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysisResult.vedicTermsDecoded.map((term, idx) => (
                <div 
                  key={idx}
                  className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-4 flex flex-col justify-between gap-3 shadow-2xs"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-serif text-base font-bold text-stone-900">
                      {term.sanskritTerm}
                    </span>
                    <span className="font-mono text-xs text-[#781D28] font-semibold">
                      INCI: {term.botanicalInci}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 text-xs">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-stone-500 font-medium block">
                        Classical Action:
                      </span>
                      <p className="text-stone-800 font-medium">{term.ayurvedicAction}</p>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono uppercase text-stone-500 font-medium block">
                        Dermatological Mechanism:
                      </span>
                      <p className="text-stone-700">{term.modernMechanism}</p>
                    </div>

                    <div className="pt-1">
                      <span className="text-[10px] font-mono uppercase text-stone-500 font-medium block">
                        Key Phyto-Actives:
                      </span>
                      <span className="font-mono text-[11px] text-stone-900 font-semibold">
                        {term.primaryPhytoActives}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Greenwashing & Processing Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            
            {/* Greenwashing Audit */}
            <div className="bg-amber-50/80 border border-amber-300 rounded-xl p-5 flex flex-col gap-1.5">
              <span className="text-xs font-mono uppercase text-amber-900 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                Greenwashing & Marketing Audit
              </span>
              <p className="text-xs text-amber-950 leading-relaxed font-medium">
                {analysisResult.greenwashingAnalysis}
              </p>
            </div>

            {/* Processing Insights */}
            <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-5 flex flex-col gap-1.5">
              <span className="text-xs font-mono uppercase text-[#13382C] font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#13382C]"></span>
                Extraction & Samskara Insights
              </span>
              <p className="text-xs text-stone-700 leading-relaxed">
                {analysisResult.processingInsights}
              </p>
            </div>

          </div>

          {/* Dosha Compatibility */}
          <div className="bg-[#FAF8F5] border border-stone-200 rounded-xl p-4 sm:p-5 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase text-stone-600 font-semibold">
              Skin Prakriti & Dosha Compatibility
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-white p-3.5 rounded-lg border border-stone-200 shadow-2xs">
                <span className="font-mono text-[10px] uppercase text-[#254252] font-semibold block mb-1">Vata Skin:</span>
                <p className="text-stone-700">{analysisResult.doshaSuitability.vata}</p>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-stone-200 shadow-2xs">
                <span className="font-mono text-[10px] uppercase text-[#872B1B] font-semibold block mb-1">Pitta Skin:</span>
                <p className="text-stone-700">{analysisResult.doshaSuitability.pitta}</p>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-stone-200 shadow-2xs">
                <span className="font-mono text-[10px] uppercase text-[#20442D] font-semibold block mb-1">Kapha Skin:</span>
                <p className="text-stone-700">{analysisResult.doshaSuitability.kapha}</p>
              </div>
            </div>
          </div>

          {/* Consumer Action Verdict */}
          <div className="bg-[#781D28] text-white rounded-xl p-5 flex flex-col gap-1.5 shadow-xs">
            <span className="text-[10px] font-mono uppercase tracking-widest text-stone-200 font-semibold">
              Consumer Summary Verdict:
            </span>
            <p className="text-xs sm:text-sm font-normal leading-relaxed text-stone-50">
              {analysisResult.consumerVerdict}
            </p>
          </div>

        </div>
      )}

    </section>
  );
}
