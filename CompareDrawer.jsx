import React from 'react';
import { 
  Scale, 
  X, 
  ArrowRight, 
  Trash2, 
  ExternalLink, 
  Star, 
  Check, 
  Store 
} from 'lucide-react';

export default function CompareDrawer({
  compareList,
  isOpen,
  setIsOpen,
  onRemoveItem,
  onClearAll
}) {
  if (compareList.length === 0) return null;

  return (
    <>
      {/* Floating Bottom Pill when closed */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 animate-in slide-in-from-bottom duration-300">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-sand-900 hover:bg-black text-white shadow-warm-xl border border-sand-700 hover:scale-105 transition-all group"
          >
            <div className="relative">
              <Scale className="w-5 h-5 text-treasure-400 group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-treasure-600 text-white text-[11px] font-black flex items-center justify-center">
                {compareList.length}
              </span>
            </div>
            <div className="text-left text-xs">
              <span className="font-bold block">Comparar Produtos ({compareList.length}/4)</span>
              <span className="text-[10px] text-sand-400">Ver lado a lado preços e specs</span>
            </div>
            <ArrowRight className="w-4 h-4 text-treasure-400" />
          </button>
        </div>
      )}

      {/* Expanded Modal Comparison Table */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-sand-950/70 backdrop-blur-sm transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          <div className="relative bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-sand-200 z-10 p-6 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-sand-200 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-treasure-100 text-treasure-700">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-sand-900">
                    Comparador de Ofertas & Especificações
                  </h3>
                  <p className="text-xs text-sand-500">
                    Analise até 4 itens lado a lado para encontrar a melhor relação custo-benefício.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={onClearAll}
                  className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Limpar Todos</span>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-sand-100 text-sand-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Side by side comparison grid */}
            <div className="overflow-x-auto pb-4">
              <div 
                className="grid gap-4" 
                style={{ gridTemplateColumns: `repeat(${compareList.length}, minmax(240px, 1fr))` }}
              >
                {compareList.map((product) => {
                  const bestStore = product.stores.reduce((prev, curr) => 
                    curr.price < prev.price ? curr : prev, product.stores[0]
                  );

                  return (
                    <div 
                      key={product.id}
                      className="bg-sand-50/70 rounded-2xl p-4 border border-sand-200 flex flex-col justify-between"
                    >
                      <div>
                        {/* Remove item button */}
                        <div className="flex justify-end mb-2">
                          <button
                            onClick={() => onRemoveItem(product.id)}
                            className="text-[11px] text-sand-400 hover:text-red-600 flex items-center gap-1 p-1 rounded-md hover:bg-sand-200/60 transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Remover</span>
                          </button>
                        </div>

                        {/* Image */}
                        <div className="w-full aspect-square bg-white rounded-xl p-3 mb-3 flex items-center justify-center border border-sand-200">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="max-h-36 object-contain"
                          />
                        </div>

                        {/* Brand & Title */}
                        <span className="text-[10px] uppercase font-bold text-sand-400 tracking-wider">
                          {product.brand}
                        </span>
                        <h4 className="font-bold text-xs text-sand-900 line-clamp-2 mb-2" title={product.title}>
                          {product.title}
                        </h4>

                        {/* Rating */}
                        <div className="flex items-center gap-1 text-xs text-amber-600 font-bold mb-3">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{product.rating}</span>
                          <span className="text-sand-400 text-[10px]">({product.reviewsCount})</span>
                        </div>

                        {/* Pricing section */}
                        <div className="p-3 bg-white rounded-xl border border-treasure-200 mb-4">
                          <span className="text-[10px] text-sand-400 block">Menor Preço Encontrado</span>
                          <div className="font-display text-xl font-extrabold text-treasure-600">
                            R$ {product.bestPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </div>
                          <span className="text-[10px] text-sand-500 font-semibold block mt-0.5">
                            Melhor na {bestStore.storeName}
                          </span>
                        </div>

                        {/* Stores Breakdown */}
                        <div className="space-y-1.5 mb-4 text-xs">
                          <span className="text-[10px] uppercase font-bold text-sand-400 tracking-wider block">
                            Preços nas Lojas:
                          </span>
                          {product.stores.map((s) => (
                            <div key={s.storeId} className="flex items-center justify-between py-1 border-b border-sand-200/60 text-[11px]">
                              <span className="text-sand-700 font-medium">{s.storeName}</span>
                              <span className="font-bold text-sand-900">R$ {s.price.toLocaleString('pt-BR')}</span>
                            </div>
                          ))}
                        </div>

                        {/* Specs comparison */}
                        <div className="space-y-1 mb-4 text-xs">
                          <span className="text-[10px] uppercase font-bold text-sand-400 tracking-wider block">
                            Destaques:
                          </span>
                          {product.specs.slice(0, 3).map((spec, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[11px] text-sand-600">
                              <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Buy action */}
                      <a
                        href={bestStore.directUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-3 rounded-xl bg-treasure-600 hover:bg-treasure-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <span>Comprar na {bestStore.storeName}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
