/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useState } from "react";
import { Product, RitualRecommendation } from "../types";
import { Sparkles, Flame, Moon, Sun, ArrowRight, ShoppingCart, Info, RotateCcw } from "lucide-react";
import { PRODUCTS } from "../data";

interface RitualAlchemistProps {
  onAddMultipleToCart: (products: Product[]) => void;
  onViewProductDetails: (product: Product) => void;
}

export default function RitualAlchemist({ onAddMultipleToCart, onViewProductDetails }: RitualAlchemistProps) {
  const [mood, setMood] = useState("Daily Devotion & Calm");
  const [scentPref, setScentPref] = useState("Sandalwood & Vetiver");
  const [skinRitual, setSkinRitual] = useState("Stress-relief & deep warmth");
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RitualRecommendation | null>(null);

  const moodOptions = [
    { label: "Meditation & Calm", val: "Daily Devotion & Calm", desc: "For slow breathing and inner grounding", icon: Moon },
    { label: "Festival Energy", val: "Festival Celebration & Uplifting", desc: "Joyous, sparkling notes for community", icon: Sparkles },
    { label: "Morning Vitality", val: "Morning Cleansing & Renewal", desc: "Crisp, awakening botanical activation", icon: Sun },
    { label: "Night Purification", val: "Night Purifying & Winddown", desc: "Clears residual negative daily energies", icon: Flame }
  ];

  const scentOptions = [
    { label: "Mysore Sandalwood & Vetiver", val: "Sandalwood & Vetiver", desc: "Earthy, creamy, heavily grounding" },
    { label: "Sambac Jasmine & Rose", val: "Jasmine & Rose", desc: "Intense, floral, deeply romantic" },
    { label: "Kashmiri Saffron & Cardamom", val: "Saffron & Cardamom", desc: "Spiced, regal, warming" },
    { label: "Himalayan Cedar & Mint", val: "Cedar & Mint", desc: "Woody, refreshing, clarifying" }
  ];

  const goalOptions = [
    { label: "Stress-relief & Deep Warmth", val: "Stress-relief & deep warmth" },
    { label: "Brightening & Sacred Glow", val: "Brightening & sacred glow" },
    { label: "Antiseptic Cleansing", val: "Antiseptic cleansing" },
    { label: "Energetic Rejuvenation", val: "Energetic rejuvenation" }
  ];

  const handleInquire = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/alchemist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          mood,
          scentPref,
          skinRitual
        })
      });

      const data = await response.json();
      setRecommendation(data);
    } catch (e) {
      console.error("Alchemist API Error:", e);
      // Fallback robust default if fetch failed (handled elegantly in server, but double defense)
      setRecommendation({
        title: "The Shanti Sandalwood Snana",
        description: "An ancient dawn bath purification ritual. As the morning light filters through Varanasi's ancient jaali screens, cold-pressed Himalayan Sandalwood and grounding Khus (Vetiver) soothe the skin, while a slow-burning Jasmine candle invokes the festival devotion of a temple courtyard. Ideal for modern restoration.",
        stepByStep: [
          "Light the Jasmine Rose candle in your sacred bathing space, pausing to align your breath with the rising flicker.",
          "Cleanse your skin with the Sandalwood Vetiver soap block under warm flowing water, focusing on the earthy, grounding aroma.",
          "Rejuvenate your breath with the Saffron and Neem toothpaste, noting the spicy marigold aura.",
          "Sit in silent meditation for three minutes, breathing in the lingering sandalwood wood-smoke and floral absolute."
        ],
        recommendedBundle: ["soap", "candle"],
        vedicWisdom: "Ayurveda teaches that self-care is not a vanity, but a daily worship of the temple that houses the soul (snana - the purificatory bath)."
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddBundleToCart = () => {
    if (!recommendation) return;
    const recommendedProducts = PRODUCTS.filter(p => recommendation.recommendedBundle.includes(p.id));
    onAddMultipleToCart(recommendedProducts);
  };

  const handleReset = () => {
    setRecommendation(null);
  };

  return (
    <div className="w-full bg-[#E8DEC9]/50 border-2 border-[#D9A441]/40 rounded-xl p-6 md:p-10 relative overflow-hidden shadow-sm">
      {/* Decorative Traditional Borders */}
      <div className="absolute inset-0 border border-[#D9A441]/10 m-2 pointer-events-none rounded-lg"></div>
      
      {/* Background Subtle Watermark Mandala */}
      <div className="absolute right-[-100px] bottom-[-100px] w-80 h-80 text-[#6E1423]/3 opacity-[0.05] pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full">
          <circle cx="50" cy="50" r="40" />
          <path d="M50 0 L50 100 M0 50 L100 50" />
        </svg>
      </div>

      {!recommendation ? (
        <div className="relative z-10 flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <span className="text-[10px] tracking-[0.3em] font-mono font-bold text-[#6E1423] uppercase">The Scent & Ritual Alchemist</span>
            <h2 className="font-serif text-2xl md:text-3xl text-[#211915] font-medium leading-tight">Consult the Vedic Oracle</h2>
            <p className="text-xs md:text-sm text-[#211915]/75 leading-relaxed font-sans">
              Answer our three scent-questions. Our server-side Gemini Alchemist will formulate a bespoke self-care sequence and custom recommend product pairings.
            </p>
          </div>

          {/* QUESTION 1: Mood & Intention */}
          <div className="flex flex-col gap-3">
            <label className="text-[10px] tracking-wider font-mono font-bold text-[#6E1423] uppercase flex items-center gap-1.5 border-b border-[#D9A441]/20 pb-1.5">
              <span>01. Select Your Intention & Occasion</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {moodOptions.map((opt) => {
                const IconComp = opt.icon;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setMood(opt.val)}
                    className={`p-4 rounded-md border text-left flex flex-col gap-2 transition-all cursor-pointer ${mood === opt.val ? 'bg-[#6E1423] text-[#F3E9DA] border-[#D9A441]' : 'bg-[#F3E9DA] text-[#211915] border-[#D9A441]/30 hover:border-[#6E1423]'}`}
                  >
                    <IconComp className={`w-5 h-5 ${mood === opt.val ? 'text-[#D9A441]' : 'text-[#6E1423]'}`} />
                    <div>
                      <span className="font-serif text-xs font-bold uppercase block">{opt.label}</span>
                      <span className={`text-[10px] leading-tight block mt-1 ${mood === opt.val ? 'text-[#F3E9DA]/70' : 'text-[#211915]/60'}`}>
                        {opt.desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* QUESTION 2: Scent Family */}
          <div className="flex flex-col gap-3">
            <label className="text-[10px] tracking-wider font-mono font-bold text-[#6E1423] uppercase flex items-center gap-1.5 border-b border-[#D9A441]/20 pb-1.5">
              <span>02. Select Your Olfactory Preference</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {scentOptions.map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setScentPref(opt.val)}
                  className={`p-4 rounded-md border text-left flex flex-col gap-2 transition-all cursor-pointer ${scentPref === opt.val ? 'bg-[#6E1423] text-[#F3E9DA] border-[#D9A441]' : 'bg-[#F3E9DA] text-[#211915] border-[#D9A441]/30 hover:border-[#6E1423]'}`}
                >
                  <span className="font-serif text-xs font-bold uppercase block">{opt.label}</span>
                  <span className={`text-[10px] leading-tight block ${scentPref === opt.val ? 'text-[#F3E9DA]/70' : 'text-[#211915]/60'}`}>
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* QUESTION 3: Skin Goal */}
          <div className="flex flex-col gap-3">
            <label className="text-[10px] tracking-wider font-mono font-bold text-[#6E1423] uppercase flex items-center gap-1.5 border-b border-[#D9A441]/20 pb-1.5">
              <span>03. Select Your Botanical & Skin Target</span>
            </label>
            <div className="flex flex-wrap gap-3">
              {goalOptions.map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setSkinRitual(opt.val)}
                  className={`px-5 py-3 rounded-full border text-xs tracking-wider uppercase font-mono transition-all cursor-pointer ${skinRitual === opt.val ? 'bg-[#0B4F4A] text-[#F3E9DA] border-[#D9A441]' : 'bg-[#F3E9DA] text-[#211915]/80 border-[#D9A441]/30 hover:border-[#0B4F4A]'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="flex justify-center mt-4">
            <motion.button
              onClick={handleInquire}
              disabled={loading}
              className="px-10 py-4 bg-[#6E1423] hover:bg-[#0B4F4A] text-[#F3E9DA] border border-[#D9A441]/50 rounded-md text-xs tracking-[0.25em] font-mono font-bold uppercase shadow-lg transition-colors flex items-center gap-3 cursor-pointer"
              whileTap={{ scale: 0.96 }}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-t-[#F3E9DA] border-[#F3E9DA]/20 rounded-full animate-spin"></div>
                  <span>INQUIRING ALCHEMIST LABS...</span>
                </>
              ) : (
                <>
                  <span>ALCHEMIZE PERSONAL RITUAL</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>
        </div>
      ) : (
        /* RITUAL RECOMMENDATION RESULTS PAGE */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 flex flex-col md:flex-row gap-8"
        >
          {/* Left Side: Poetic recommendation details */}
          <div className="w-full md:w-2/3 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] tracking-[0.25em] font-mono font-bold text-[#D9A441] uppercase flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" /> BESPOKE VEDA COUPLING
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-[#6E1423] font-medium leading-tight">
                {recommendation.title}
              </h3>
            </div>

            {/* Poetic description block */}
            <p className="text-[13px] leading-relaxed text-[#211915]/90 font-serif italic bg-[#F3E9DA]/60 p-5 rounded border border-[#D9A441]/20 shadow-inner">
              "{recommendation.description}"
            </p>

            {/* Wisdom block */}
            <div className="border border-[#0B4F4A]/25 p-4 rounded bg-[#0B4F4A]/5 text-[12px] font-sans text-[#0B4F4A] flex gap-3 items-start leading-relaxed">
              <Info className="w-4 h-4 text-[#0B4F4A] mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-mono font-bold uppercase block text-[9px] text-[#0B4F4A] tracking-wider mb-0.5">Sanskrit Sage Insight</span>
                <p className="italic">"{recommendation.vedicWisdom}"</p>
              </div>
            </div>

            {/* Step-by-step list */}
            <div className="flex flex-col gap-3.5">
              <h4 className="text-[10px] tracking-wider font-mono font-bold text-[#211915]/60 uppercase border-b border-[#D9A441]/10 pb-1">
                Conduct of the Ceremony
              </h4>
              <div className="flex flex-col gap-3">
                {recommendation.stepByStep.map((step, idx) => (
                  <div key={idx} className="flex gap-3 text-xs leading-relaxed font-sans text-[#211915]/85">
                    <span className="w-5 h-5 rounded-full bg-[#6E1423] text-[#F3E9DA] flex items-center justify-center font-mono text-[9px] font-bold flex-shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Recommended Products and checkout block */}
          <div className="w-full md:w-1/3 border border-[#D9A441]/35 rounded-lg p-5 bg-[#F3E9DA] flex flex-col gap-5 justify-between">
            <div className="flex flex-col gap-4">
              <span className="text-[9px] tracking-widest font-mono text-[#211915]/50 block uppercase text-center border-b border-[#D9A441]/20 pb-2">
                RECOMMENDED PAIRING BUNDLE
              </span>

              {/* Render small product preview cards */}
              <div className="flex flex-col gap-3">
                {PRODUCTS.filter((p) => recommendation.recommendedBundle.includes(p.id)).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => onViewProductDetails(p)}
                    className="flex gap-3 items-center p-2 bg-[#E8DEC9]/35 hover:bg-[#E8DEC9]/70 rounded border border-[#D9A441]/10 cursor-pointer transition-colors"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-contain bg-[#E8DEC9] rounded p-1 mix-blend-multiply"
                    />
                    <div className="min-w-0">
                      <h5 className="font-serif text-[12px] font-bold text-[#211915] leading-tight truncate">
                        {p.name}
                      </h5>
                      <span className="text-[10px] font-mono text-[#6E1423] font-semibold block">
                        ₹{p.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {/* Add bundle to bag CTA */}
              <motion.button
                onClick={handleAddBundleToCart}
                className="w-full bg-[#6E1423] hover:bg-[#0B4F4A] text-[#F3E9DA] border border-[#D9A441]/40 py-3 rounded font-mono font-bold text-xs tracking-wider uppercase transition-colors shadow flex items-center justify-center gap-2 cursor-pointer"
                whileTap={{ scale: 0.97 }}
              >
                <ShoppingCart className="w-4 h-4" />
                <span>INVOKE BUNDLE TO BAG</span>
              </motion.button>

              {/* Reset oracle */}
              <button
                onClick={handleReset}
                className="w-full border border-[#211915]/20 hover:bg-[#E8DEC9]/30 py-2.5 rounded font-mono text-[9px] tracking-widest text-[#211915]/60 uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Re-consult the oracle</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
