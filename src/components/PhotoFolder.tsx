/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Folder, 
  Image as ImageIcon, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Maximize2, 
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  ShoppingBag
} from "lucide-react";
import { PRODUCTS } from "../data";
import { Product } from "../types";

interface PhotoFolderProps {
  onAddToCart: (product: Product) => void;
  onViewProductDetails: (product: Product) => void;
}

export default function PhotoFolder({ onAddToCart, onViewProductDetails }: PhotoFolderProps) {
  const [activeTab, setActiveTab] = useState<string>("hero");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [magnify, setMagnify] = useState<boolean>(false);

  // Photos data mapping
  const photos = [
    {
      id: "hero",
      title: "01_hero_altar_scene.jpg",
      displayName: "The Sacred Altar Setting",
      path: "/assets/images/hero_banner_1783887877901.jpg",
      dimensions: "16:9 Aspect • Ultra High Fidelity",
      camera: "Phase One IQ4 • 80mm Leaf Shutter Lens",
      lighting: "Diffused morning north light through brass jaali screen",
      description: "Our signature editorial photo establishing the atmospheric environment of Rang & Veda. Taken inside a preserved 18th-century Rajput haveli courtyard, capturing the warm play of morning sun rays across cold-pressed soaps, hand-lattice brass diya casting, and holy cedar wood.",
      sourcingCoordinates: "Jodhpur, Rajasthan (26.2980° N, 73.0188° E)",
      colorPalette: ["#6E1423", "#D9A441", "#F3E9DA", "#0B4F4A", "#211915"],
      productId: null, // General hero banner
    },
    {
      id: "soap",
      title: "02_sandalwood_snana.jpg",
      displayName: "Kashi Sandalwood & Vetiver Block",
      path: "/assets/images/sandalwood_soap_1783887890667.jpg",
      dimensions: "1:1 Square • Macro Organic Focus",
      camera: "Hasselblad X2D • 120mm f/2.5 Macro Lens",
      lighting: "Direct, high-contrast tropical morning shadows",
      description: "A gorgeous macro capture illustrating the highly organic, fibrous texture of our hand-wrapped Sandalwood Snana blocks. The image details the exposed wild-harvested Vetiver (Khus) roots embedded in the creamy turmeric-haldi base, bound by traditional red wax sealing.",
      sourcingCoordinates: "Mysore, Karnataka (12.2958° N, 76.6394° E)",
      colorPalette: ["#D9A441", "#E8DEC9", "#211915", "#6E1423", "#8B5A2B"],
      productId: "soap",
    },
    {
      id: "candle",
      title: "03_jasmine_candle.jpg",
      displayName: "Haveli Brass Diya & Jasmine Candle",
      path: "/assets/images/jasmine_candle_1783887903028.jpg",
      dimensions: "1:1 Square • Intimate Atmosphere",
      camera: "Phase One IQ4 • 150mm f/2.8 Portrait Lens",
      lighting: "Single flame luminescence with long exposure background glow",
      description: "This photograph displays the heavyweight Moradabad pure brass container casting intricate, warm lace-like geometric shadows. The flame captures the slow, uniform melt of our natural soy & coconut wax pool infused with Tamil Nadu Jasmine absolute.",
      sourcingCoordinates: "Moradabad, Uttar Pradesh (28.8386° N, 78.7768° E)",
      colorPalette: ["#D9A441", "#211915", "#6E1423", "#E8DEC9", "#4A3B32"],
      productId: "candle",
    },
    {
      id: "toothpaste",
      title: "04_neem_saffron_toothpaste.jpg",
      displayName: "Saffron & Neem Toothpaste Tube",
      path: "/assets/images/neem_saffron_toothpaste_1783887915243.jpg",
      dimensions: "1:1 Square • Studio Editorial",
      camera: "Hasselblad X2D • 90mm Lens",
      lighting: "Diffused overhead softbox with warm golden bounce cards",
      description: "A pristine product shot capturing the custom-drawn marigold-garland motif across our pure aluminum squeeze-fold tube. The dynamic lighting reflects beautifully off the polished octagonal brass cap, mirroring ancient apothecary heritage.",
      sourcingCoordinates: "Pampore, Jammu & Kashmir (34.0207° N, 74.9213° E)",
      colorPalette: ["#F3E9DA", "#6E1423", "#D9A441", "#0B4F4A", "#8F253B"],
      productId: "toothpaste",
    }
  ];

  const currentPhoto = photos.find(p => p.id === activeTab) || photos[0];
  const relatedProduct = currentPhoto.productId ? PRODUCTS.find(p => p.id === currentPhoto.productId) : null;

  const handleCopyPath = (path: string) => {
    navigator.clipboard.writeText(path);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(null), 2500);
  };

  return (
    <div className="w-full bg-[#EAD8B1]/40 border-2 border-[#D9A441]/50 rounded-2xl p-6 md:p-10 relative overflow-hidden shadow-md">
      {/* Visual Traditional Lattice Backdrop Overlay */}
      <div className="absolute inset-0 border border-[#D9A441]/10 m-2.5 pointer-events-none rounded-xl"></div>

      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-2 mb-8 relative z-10">
        <span className="text-[10px] tracking-[0.3em] font-mono font-bold text-[#6E1423] uppercase flex justify-center items-center gap-1.5">
          <Folder className="w-3.5 h-3.5 text-[#D9A441]" />
          <span>Veda Media Vault</span>
        </span>
        <h2 className="font-serif text-2xl md:text-3xl text-[#211915] font-medium leading-tight">
          The Photographic Archive Folder
        </h2>
        <p className="text-xs text-[#211915]/70 max-w-lg mx-auto font-sans">
          A physical-style visual folder comprising all high-resolution photography assets of our website. Browse coordinates, technical photo metadata, and download original files.
        </p>
      </div>

      {/* THE PHYSICAL FOLDER WRAPPER */}
      <div className="w-full flex flex-col relative z-10 border border-[#D9A441]/40 rounded-xl bg-[#F3E9DA]/90 shadow-2xl overflow-hidden">
        
        {/* FILE FOLDER TAB INDEX DIVIDERS (Top bar of Manila folder) */}
        <div className="flex flex-wrap bg-[#E8DEC9]/60 border-b border-[#D9A441]/35 p-1 pt-3 gap-1 md:gap-2">
          {photos.map((photo) => (
            <button
              key={photo.id}
              onClick={() => {
                setActiveTab(photo.id);
                setMagnify(false);
              }}
              className={`relative px-4 py-2.5 rounded-t-lg text-left transition-all duration-300 cursor-pointer flex items-center gap-2 font-mono text-[9.5px] tracking-wider font-bold uppercase select-none border-t border-x ${
                activeTab === photo.id 
                  ? "bg-[#F3E9DA] text-[#6E1423] border-[#D9A441] shadow-[-2px_-2px_10px_rgba(217,164,65,0.06)] translate-y-[2px] z-10" 
                  : "bg-[#E8DEC9]/50 text-[#211915]/60 border-transparent hover:bg-[#E8DEC9] hover:text-[#211915]"
              }`}
            >
              <ImageIcon className={`w-3.5 h-3.5 ${activeTab === photo.id ? "text-[#6E1423]" : "text-[#211915]/40"}`} />
              <span className="truncate max-w-[130px] md:max-w-none">{photo.title}</span>
              {activeTab === photo.id && (
                <div className="absolute -bottom-[2px] left-0 right-0 h-[3px] bg-[#F3E9DA] z-20"></div>
              )}
            </button>
          ))}
        </div>

        {/* FOLDER INNER SHEET */}
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-h-[450px]">
          
          {/* Left Hand: Gorgeous Gilded Framed Photo with Zoom features */}
          <div className="lg:col-span-6 flex flex-col gap-4 w-full">
            <div className="relative group overflow-hidden rounded-lg border-4 border-[#D9A441] p-1 bg-[#E8DEC9] shadow-xl">
              
              {/* Corner Traditional Accents */}
              <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#6E1423]/40"></div>
              <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#6E1423]/40"></div>
              <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#6E1423]/40"></div>
              <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#6E1423]/40"></div>

              {/* Real Image container with magnifying glass option */}
              <div className="relative overflow-hidden aspect-[4/3] rounded bg-white flex items-center justify-center">
                <motion.img
                  key={currentPhoto.path}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: magnify ? 1.3 : 1 }}
                  transition={{ duration: 0.4 }}
                  src={currentPhoto.path}
                  alt={currentPhoto.displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover mix-blend-multiply cursor-zoom-in"
                  onClick={() => setMagnify(!magnify)}
                />

                {/* Technical Overlay Badges */}
                <div className="absolute top-3 left-3 bg-[#211915]/95 text-[#D9A441] text-[8px] font-mono tracking-widest px-2.5 py-1 rounded border border-[#D9A441]/20 uppercase">
                  {currentPhoto.dimensions}
                </div>
              </div>

              {/* Magnify Hint Button */}
              <button 
                onClick={() => setMagnify(!magnify)}
                className="absolute bottom-3 right-3 bg-[#F3E9DA] hover:bg-[#6E1423] hover:text-[#F3E9DA] text-[#211915] p-2 rounded shadow border border-[#D9A441]/35 cursor-pointer transition-colors"
                title="Toggle Photo Magnification"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Saffron and Ivory Color Palette Swatches */}
            <div className="bg-[#E8DEC9]/35 border border-[#D9A441]/20 rounded-md p-3.5 flex flex-col gap-2">
              <span className="text-[9px] font-mono tracking-wider font-bold text-[#211915]/50 uppercase block">
                Vedic Color Hex Palette Extraction:
              </span>
              <div className="flex gap-2">
                {currentPhoto.colorPalette.map((color, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <div 
                      className="w-full h-8 rounded border border-black/15 shadow-sm" 
                      style={{ backgroundColor: color }}
                    ></div>
                    <span className="text-[8px] font-mono text-[#211915]/60 select-all font-bold">{color}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Hand: Rich Editorial Sourcing Details and Actions */}
          <div className="lg:col-span-6 flex flex-col gap-6 h-full justify-between">
            <div className="flex flex-col gap-4">
              <div className="border-b border-[#D9A441]/20 pb-4">
                <span className="text-[10px] tracking-widest font-mono font-bold text-[#6E1423] uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#D9A441]" /> PHOTO DOSSIER
                </span>
                <h3 className="font-serif text-xl md:text-2xl text-[#211915] font-medium leading-tight mt-1">
                  {currentPhoto.displayName}
                </h3>
              </div>

              {/* Poetic description block */}
              <p className="text-[12.5px] leading-relaxed text-[#211915]/85 font-sans">
                {currentPhoto.description}
              </p>

              {/* Technical Specifications Specs Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-[#D9A441]/20 py-4 font-sans text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono uppercase text-[#211915]/50 font-bold">Primary Camera Setup:</span>
                  <span className="text-[#211915] font-medium leading-tight">{currentPhoto.camera}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono uppercase text-[#211915]/50 font-bold">Sensing Coordinates:</span>
                  <span className="text-[#6E1423] font-mono text-[10px] font-bold flex items-center gap-1 leading-tight">
                    <MapPin className="w-3 h-3 text-[#D9A441]" /> {currentPhoto.sourcingCoordinates}
                  </span>
                </div>
                <div className="flex flex-col gap-1 col-span-2">
                  <span className="text-[9px] font-mono uppercase text-[#211915]/50 font-bold">Artistic Lighting & Tone:</span>
                  <span className="text-[#211915] leading-relaxed italic">"{currentPhoto.lighting}"</span>
                </div>
              </div>
            </div>

            {/* ACTION FOOTER */}
            <div className="flex flex-col gap-3.5 mt-4">
              <div className="grid grid-cols-2 gap-3">
                
                {/* 1. DOWNLOAD PHOTO LINK */}
                <a
                  href={currentPhoto.path}
                  download={currentPhoto.title}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#6E1423] hover:bg-[#0B4F4A] text-[#F3E9DA] border border-[#D9A441]/40 py-3 rounded text-center font-mono font-bold text-[10px] tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Photo</span>
                </a>

                {/* 2. COPY ABSOLUTE FILE PATH TO CLIPBOARD */}
                <button
                  onClick={() => handleCopyPath(currentPhoto.path)}
                  className="border border-[#D9A441] hover:bg-[#E8DEC9]/50 text-[#211915] py-3 rounded font-mono font-bold text-[10px] tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedPath === currentPhoto.path ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-700 animate-bounce" />
                      <span className="text-green-700">Path Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6E1423]" />
                      <span>Copy File Path</span>
                    </>
                  )}
                </button>

              </div>

              {/* 3. RELATED PRODUCT DIRECT ATTACHMENT */}
              {relatedProduct && (
                <div className="border border-[#0B4F4A]/30 rounded bg-[#0B4F4A]/5 p-3 flex justify-between items-center gap-4">
                  <div className="min-w-0">
                    <span className="text-[8px] font-mono text-[#0B4F4A] block uppercase font-bold tracking-wider">
                      FEATURED BOTANICAL ITEM:
                    </span>
                    <h4 className="font-serif text-xs font-bold text-[#211915] truncate">
                      {relatedProduct.name}
                    </h4>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => onViewProductDetails(relatedProduct)}
                      className="px-3 py-1.5 border border-[#211915]/30 hover:bg-[#F3E9DA] text-[#211915] rounded text-[9px] font-mono uppercase tracking-wider font-semibold cursor-pointer transition-colors"
                    >
                      Specifications
                    </button>
                    <button
                      onClick={() => onAddToCart(relatedProduct)}
                      className="px-3 py-1.5 bg-[#0B4F4A] hover:bg-[#6E1423] text-[#F3E9DA] rounded text-[9px] font-mono uppercase tracking-wider font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Invoke Bag</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
