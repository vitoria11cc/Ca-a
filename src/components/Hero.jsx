import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  TrendingDown, 
  Coins, 
  CheckCircle2, 
  Compass, 
  ExternalLink 
} from 'lucide-react';
import { POPULAR_SEARCHES } from '../data/categories';

export default function Hero({ searchTerm, setSearchTerm, onQuickSearch }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-sand-100 via-sand-50 to-sand-50 border-b border-sand-200 py-10 lg:py-14">
      {/* Subtle decorative background circles */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-treasure-300/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-72 h-72 bg-gold-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-treasure-100/80 border border-treasure-300/80 text-treasure-900 text-xs font-bold mb-4 shadow-sm animate-pulse-subtle">
            <Sparkles className="w-3.5 h-3.5 text-treasure-600" />
            <span>O Mapa Definitivo das Ofertas na Web</span>
          </div>

          {/* Main Title */}
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-sand-900 tracking-tight leading-tight">
            Garimpe os <span className="text-transparent bg-clip-text bg-gradient-to-r from-treasure-600 via-treasure-500 to-gold-600">menores preços</span> nos maiores marketplaces
          </h1>

          {/* Subtitle */}
          <p className="mt-3.5 text-base sm:text-lg text-sand-600 font-normal leading-relaxed">
            Pesquise um produto uma única vez e descubra onde ele está mais barato entre <strong>Mercado Livre, Amazon, Magalu, Shopee, KaBuM</strong> e muito mais. Sem rodeios, só economia!
          </p>

          {/* Quick Filter Tag Cloud */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-sand-500 font-semibold flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5 text-treasure-600" />
              Buscas em alta:
            </span>
            {POPULAR_SEARCHES.slice(0, 5).map((query) => (
              <button
                key={query}
                type="button"
                onClick={() => onQuickSearch(query)}
                className="px-3 py-1 rounded-full bg-white hover:bg-treasure-100 text-sand-700 hover:text-treasure-900 border border-sand-200/90 hover:border-treasure-300 font-medium transition-all shadow-2xs"
              >
                {query}
              </button>
            ))}
          </div>

          {/* Key Advantages Metric Bar */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6 border-t border-sand-200/60 text-left">
            <div className="bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-sand-200/70 shadow-2xs">
              <div className="flex items-center gap-2 text-treasure-700 font-bold text-sm">
                <Coins className="w-4 h-4 text-treasure-500" />
                <span>+50.000 Preços</span>
              </div>
              <p className="text-[11px] text-sand-500 mt-0.5">Atualizados diariamente</p>
            </div>

            <div className="bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-sand-200/70 shadow-2xs">
              <div className="flex items-center gap-2 text-treasure-700 font-bold text-sm">
                <Compass className="w-4 h-4 text-treasure-500" />
                <span>6+ Marketplaces</span>
              </div>
              <p className="text-[11px] text-sand-500 mt-0.5">Comparados em 1 clique</p>
            </div>

            <div className="bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-sand-200/70 shadow-2xs">
              <div className="flex items-center gap-2 text-treasure-700 font-bold text-sm">
                <TrendingDown className="w-4 h-4 text-treasure-500" />
                <span>Histórico 6 Meses</span>
              </div>
              <p className="text-[11px] text-sand-500 mt-0.5">Identifique se é oferta real</p>
            </div>

            <div className="bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-sand-200/70 shadow-2xs">
              <div className="flex items-center gap-2 text-treasure-700 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-treasure-500" />
                <span>Lojas Confiáveis</span>
              </div>
              <p className="text-[11px] text-sand-500 mt-0.5">Vendedores verificados</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
