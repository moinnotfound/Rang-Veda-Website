import React, { useState } from "react";
import { 
  BookOpen, 
  Search, 
  FlaskConical, 
  ShieldAlert, 
  Sparkles, 
  HelpCircle, 
  Menu, 
  X,
  Scroll,
  Layers
} from "lucide-react";

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function Header({ 
  activeSection, 
  onNavigate,
  searchTerm,
  onSearchChange
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "lexicon", label: "Botanical Lexicon", icon: BookOpen },
    { id: "decoder", label: "Label Decoder", icon: Sparkles },
    { id: "processes", label: "Extraction Science", icon: FlaskConical },
    { id: "greenwashing", label: "Truth Guide", icon: ShieldAlert },
    { id: "doshas", label: "Skin Doshas", icon: Layers },
    { id: "myths", label: "Myth vs Fact", icon: HelpCircle },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        
        {/* Brand & Platform Identity */}
        <div 
          onClick={() => handleNavClick("lexicon")}
          className="cursor-pointer flex items-center gap-3 select-none group shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-[#781D28] text-stone-50 flex items-center justify-center transition-transform group-hover:scale-105 shadow-xs">
            <Scroll className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-lg font-bold tracking-tight text-stone-900 leading-none">
                Rang & Veda
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#781D28]"></span>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase mt-0.5">
              Botanical Compendium
            </span>
          </div>
        </div>

        {/* Global Quick Search Input */}
        <div className="hidden md:flex items-center flex-1 max-w-sm relative">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search Sanskrit, INCI or herb..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-7 py-1.5 text-xs font-sans bg-white hover:bg-stone-50 text-stone-900 placeholder-stone-400 rounded-lg border border-stone-200 focus:outline-none focus:border-[#781D28] focus:ring-1 focus:ring-[#781D28]/20 transition-all shadow-xs"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 text-xs text-stone-400 hover:text-stone-700"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 shrink-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#781D28] text-white shadow-xs"
                    : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-100 border border-stone-200/60 cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-t border-stone-200 p-4 flex flex-col gap-3 shadow-lg">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search Sanskrit or Botanical terms..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-white text-stone-900 placeholder-stone-400 rounded-lg border border-stone-200 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-1 pt-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`p-2.5 rounded-lg text-xs font-medium text-left flex items-center gap-2 transition-colors ${
                    isActive
                      ? "bg-stone-900 text-stone-50"
                      : "text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 opacity-70" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
