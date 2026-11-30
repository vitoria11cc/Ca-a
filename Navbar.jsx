import React, { useState, useRef, useEffect } from 'react';
import { 
  Compass, 
  Search, 
  SlidersHorizontal, 
  Scale, 
  Bell, 
  Sparkles, 
  Ticket, 
  X, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { POPULAR_SEARCHES } from '../data/categories';

export default function Navbar({ 
  searchTerm, 
  setSearchTerm, 
  selectedCategory, 
  setSelectedCategory,
  compareList, 
  setIsCompareOpen,
  onOpenAlertModal,
  totalProductsCount
}) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchFocused(false);
  };

  const handleSelectSuggestion = (text) => {
    setSearchTerm(text);
    setIsSearchFocused(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-sand-50/95 backdrop-blur-md border-b border-sand-200/80 transition-all">
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-sand-900 via-treasure-900 to-sand-900 text-sand-100 text-xs py-1.5 px-4 text-center flex items-center justify-center gap-2 font-medium">
        <Sparkles className="w-3.5 h-3.5 text-treasure-400 animate-pulse" />
        <span>Economize até 45% nos <strong>Achados de Ouro</strong> de hoje! Monitoramos +50.000 preços.</span>
        <a href="#achados-de-ouro" className="underline hover:text-treasure-300 ml-1 inline-flex items-center gap-0.5">
          Ver ofertas <ArrowRight className="w-3 h-3" />
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-treasure-500 via-treasure-600 to-treasure-700 flex items-center justify-center shadow-md shadow-treasure-500/25 group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6 text-white transform group-hover:rotate-45 transition-transform duration-500" />
              </div>
              <div>
                <span className="font-display font-extrabold text-2xl tracking-tight text-sand-900 flex items-center gap-1">
                  Caça ao <span className="text-treasure-600 underline decoration-treasure-300 decoration-wavy decoration-2">Tesouro</span>
                </span>
                <span className="block text-[10px] uppercase tracking-wider font-semibold text-sand-500">
                  Radar Inteligente de Menor Preço
                </span>
              </div>
            </a>
          </div>

          {/* Global Search Bar */}
          <div className="flex-1 max-w-2xl relative" ref={searchContainerRef}>
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Pesquise por produto, marca (ex: iPhone 15, PlayStation, Air Fryer)..."
                  className="w-full pl-11 pr-24 py-3 bg-white/90 hover:bg-white text-sand-900 placeholder-sand-400 rounded-2xl border border-sand-300 focus:border-treasure-500 focus:ring-4 focus:ring-treasure-500/15 outline-none shadow-sm transition-all text-sm font-medium"
                />
                
                <div className="absolute left-3.5 text-treasure-600 pointer-events-none">
                  <Search className="w-5 h-5" />
                </div>

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-14 text-sand-400 hover:text-sand-700 p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="submit"
                  className="absolute right-1.5 px-3.5 py-1.5 bg-treasure-600 hover:bg-treasure-700 active:bg-treasure-800 text-white text-xs font-semibold rounded-xl transition-colors shadow-sm flex items-center gap-1"
                >
                  <span>Buscar</span>
                </button>
              </div>
            </form>

            {/* Quick Autocomplete Suggestions Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-sand-200 shadow-warm-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="text-xs font-bold uppercase text-sand-400 tracking-wider mb-2 flex items-center gap-1.5">
                  <TrendingDown className="w-3.5 h-3.5 text-treasure-500" />
                  <span>Termos mais garimpados no momento</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_SEARCHES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSelectSuggestion(item)}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg bg-sand-100 hover:bg-treasure-100 hover:text-treasure-800 text-sand-700 transition-colors flex items-center gap-1.5"
                    >
                      <Search className="w-3 h-3 text-treasure-600" />
                      {item}
                    </button>
                  ))}
                </div>

                <div className="mt-3 pt-3 border-t border-sand-100 flex items-center justify-between text-xs text-sand-500">
                  <span>💡 Dica: Você também pode comparar preços diretamente entre lojas abaixo!</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions / Navigation Items */}
          <div className="hidden lg:flex items-center gap-3">
            <a 
              href="#marketplaces-hub" 
              className="text-xs font-semibold text-sand-700 hover:text-treasure-600 px-3 py-2 rounded-xl hover:bg-sand-100 transition-colors flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-treasure-500" />
              <span>Multi-Marketplaces</span>
            </a>

            <a 
              href="#cupons" 
              className="text-xs font-semibold text-sand-700 hover:text-treasure-600 px-3 py-2 rounded-xl hover:bg-sand-100 transition-colors flex items-center gap-1.5"
            >
              <Ticket className="w-4 h-4 text-treasure-500" />
              <span>Cupons</span>
            </a>

            {/* Compare Button */}
            <button
              onClick={() => setIsCompareOpen(true)}
              className="relative px-3.5 py-2 rounded-xl border border-sand-300 hover:border-treasure-400 bg-white hover:bg-treasure-50 text-sand-800 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm"
              title="Comparar produtos lado a lado"
            >
              <Scale className="w-4 h-4 text-treasure-600" />
              <span>Comparar</span>
              {compareList.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-treasure-600 text-white text-[11px] font-bold flex items-center justify-center animate-bounce">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Price Alert Button */}
            <button
              onClick={() => onOpenAlertModal(null)}
              className="p-2.5 rounded-xl border border-sand-200 hover:border-treasure-300 bg-white hover:bg-treasure-50 text-sand-700 hover:text-treasure-600 transition-all shadow-sm"
              title="Criar alerta de preço"
            >
              <Bell className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
