import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  Clock, 
  ArrowRight, 
  TrendingDown, 
  ChevronRight,
  ExternalLink 
} from 'lucide-react';
import ProductCard from './ProductCard';

export default function DealsSection({ 
  products, 
  onOpenDetails, 
  onOpenAlert, 
  onToggleCompare, 
  compareList 
}) {
  const [dealFilter, setDealFilter] = useState('all');

  // Filter deal products
  const dealProducts = products.filter((p) => p.isDealOfTheDay || p.isGoldenFind);

  const displayedDeals = dealProducts.filter((p) => {
    if (dealFilter === 'golden') return p.isGoldenFind;
    if (dealFilter === 'relampago') return p.isDealOfTheDay;
    if (dealFilter === 'under1000') return p.bestPrice < 1000;
    return true;
  });

  return (
    <section id="achados-de-ouro" className="py-10 bg-gradient-to-b from-treasure-50/70 via-sand-50 to-sand-50 border-b border-sand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-treasure-500 text-white text-xs font-bold mb-2 shadow-xs">
              <Flame className="w-3.5 h-3.5 animate-bounce" />
              <span>Ofertas Quentes & Achados de Ouro</span>
            </div>
            
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-sand-900 tracking-tight">
              Os Maiores Descontos Garimpados Hoje
            </h2>
            <p className="text-xs sm:text-sm text-sand-600 mt-1">
              Produtos com queda de preço comprovada nos últimos meses e menor cotação nas principais lojas.
            </p>
          </div>

          {/* Quick tab filters for deals */}
          <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl border border-sand-200/90 shadow-2xs">
            <button
              onClick={() => setDealFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                dealFilter === 'all'
                  ? 'bg-treasure-600 text-white shadow-xs'
                  : 'text-sand-600 hover:bg-sand-100'
              }`}
            >
              Todos Destaques
            </button>
            <button
              onClick={() => setDealFilter('golden')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                dealFilter === 'golden'
                  ? 'bg-treasure-600 text-white shadow-xs'
                  : 'text-sand-600 hover:bg-sand-100'
              }`}
            >
              Achados de Ouro
            </button>
            <button
              onClick={() => setDealFilter('relampago')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                dealFilter === 'relampago'
                  ? 'bg-treasure-600 text-white shadow-xs'
                  : 'text-sand-600 hover:bg-sand-100'
              }`}
            >
              Ofertas Relâmpago
            </button>
            <button
              onClick={() => setDealFilter('under1000')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                dealFilter === 'under1000'
                  ? 'bg-treasure-600 text-white shadow-xs'
                  : 'text-sand-600 hover:bg-sand-100'
              }`}
            >
              Até R$ 1.000
            </button>
          </div>
        </div>

        {/* Products Grid for Deals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {displayedDeals.map((product) => {
            const isCompared = compareList.some((p) => p.id === product.id);

            return (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={onOpenDetails}
                onOpenAlert={onOpenAlert}
                onToggleCompare={onToggleCompare}
                isCompared={isCompared}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}
