import React from 'react';
import { 
  Sparkles, 
  Star, 
  ExternalLink, 
  Scale, 
  Bell, 
  TrendingDown, 
  Truck, 
  Check, 
  Store,
  ArrowRight
} from 'lucide-react';

export default function ProductCard({
  product,
  onOpenDetails,
  onOpenAlert,
  onToggleCompare,
  isCompared,
}) {
  const discountPercent = Math.round(
    ((product.originalPrice - product.bestPrice) / product.originalPrice) * 100
  );

  // Find the store with the lowest price
  const bestStoreOffer = product.stores.reduce((prev, curr) => 
    curr.price < prev.price ? curr : prev, product.stores[0]
  );

  return (
    <div className="bg-white rounded-2xl border border-sand-200/90 hover:border-treasure-300 hover:shadow-warm-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      
      {/* Top Media & Badges */}
      <div className="relative p-4 pb-2 bg-gradient-to-b from-sand-100/40 to-transparent">
        
        {/* Badges container */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <div className="flex flex-col gap-1 items-start">
            {product.isGoldenFind && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-gold-600 text-white text-[10px] font-extrabold tracking-wide shadow-sm shadow-amber-500/30">
                <Sparkles className="w-3 h-3 text-yellow-200" />
                ACHADO DE OURO
              </span>
            )}
            {discountPercent > 0 && (
              <span className="inline-block px-2 py-0.5 rounded-md bg-treasure-600 text-white text-[10px] font-black tracking-tight shadow-xs">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Quick Alert Bell */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenAlert(product);
            }}
            className="pointer-events-auto p-1.5 rounded-xl bg-white/90 hover:bg-treasure-100 text-sand-500 hover:text-treasure-700 transition-colors shadow-2xs border border-sand-200"
            title="Criar alerta de preço para este produto"
          >
            <Bell className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Image */}
        <div 
          onClick={() => onOpenDetails(product)}
          className="aspect-square w-full rounded-xl overflow-hidden cursor-pointer flex items-center justify-center p-4 bg-white"
        >
          <img
            src={product.image}
            alt={product.title}
            className="object-contain w-full h-full max-h-48 group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>

      </div>

      {/* Body info */}
      <div className="p-4 pt-1 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[11px] font-medium text-sand-400 mb-1">
            <span className="uppercase tracking-wider font-bold text-sand-500">{product.brand}</span>
            <div className="flex items-center gap-1 text-amber-600 font-bold">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-sand-400 text-[10px]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onOpenDetails(product)}
            className="font-bold text-xs sm:text-sm text-sand-900 group-hover:text-treasure-600 transition-colors line-clamp-2 cursor-pointer leading-snug mb-2"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Stores availability pills */}
          <div className="flex items-center gap-1 mb-3 text-[11px] text-sand-500">
            <Store className="w-3.5 h-3.5 text-treasure-600 shrink-0" />
            <span>Comparado em <strong>{product.stores.length} lojas</strong></span>
          </div>

          {/* Pricing Box */}
          <div className="bg-sand-50/90 rounded-xl p-3 border border-sand-200/80 mb-3">
            <div className="flex items-baseline gap-1.5 mb-0.5">
              <span className="text-[10px] text-sand-400">a partir de</span>
              <span className="text-xs text-sand-400 line-through">
                R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="text-xs font-bold text-treasure-700">R$</span>
              <span className="font-display text-xl sm:text-2xl font-extrabold text-treasure-600 tracking-tight">
                {product.bestPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <p className="text-[10px] font-semibold text-sand-600 mt-0.5">
              {bestStoreOffer?.installments || 'À vista ou parcelado'}
            </p>

            <div className="mt-2 pt-2 border-t border-sand-200/60 flex items-center justify-between text-[10px]">
              <span className="font-semibold text-sand-700 flex items-center gap-1">
                Melhor oferta na <strong className="text-treasure-700">{bestStoreOffer?.storeName}</strong>
              </span>
              {bestStoreOffer?.freeShipping && (
                <span className="text-emerald-700 font-bold flex items-center gap-0.5">
                  <Truck className="w-2.5 h-2.5" /> Grátis
                </span>
              )}
            </div>
          </div>

          {/* Historical price hint */}
          <div className="flex items-center gap-1 text-[10px] font-medium text-emerald-700 mb-3 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
            <TrendingDown className="w-3 h-3 shrink-0" />
            <span>Menor preço dos últimos 40 dias</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1 border-t border-sand-100">
          <div className="flex items-center gap-2">
            
            {/* Direct purchase link */}
            <a
              href={bestStoreOffer?.directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-3 rounded-xl bg-treasure-600 hover:bg-treasure-700 active:bg-treasure-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm shadow-treasure-600/20"
            >
              <span>Ir para a Loja</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Compare toggle */}
            <button
              type="button"
              onClick={() => onToggleCompare(product)}
              className={`p-2 rounded-xl border text-xs font-semibold transition-all ${
                isCompared
                  ? 'bg-treasure-100 border-treasure-400 text-treasure-800'
                  : 'bg-white hover:bg-sand-100 border-sand-300 text-sand-700'
              }`}
              title={isCompared ? 'Remover da comparação' : 'Comparar lado a lado'}
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>

          {/* View Details button */}
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="w-full py-1.5 text-center text-xs font-semibold text-sand-600 hover:text-treasure-700 hover:bg-sand-100 rounded-lg transition-colors flex items-center justify-center gap-1"
          >
            <span>Ver histórico e todas as {product.stores.length} lojas</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

      </div>

    </div>
  );
}
