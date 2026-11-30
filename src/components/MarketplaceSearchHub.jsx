import React, { useState } from 'react';
import { 
  Compass, 
  ExternalLink, 
  ArrowUpRight, 
  Search, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Check 
} from 'lucide-react';
import { MARKETPLACES } from '../data/marketplaces';

export default function MarketplaceSearchHub({ activeSearchTerm }) {
  const [customTerm, setCustomTerm] = useState('');
  const [copiedStore, setCopiedStore] = useState(null);

  const queryToSearch = customTerm.trim() || activeSearchTerm || 'melhores ofertas';

  return (
    <section id="marketplaces-hub" className="py-8 bg-sand-100/60 border-y border-sand-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-treasure-700 bg-treasure-100 px-2.5 py-1 rounded-md mb-2">
              <Compass className="w-3.5 h-3.5 text-treasure-600" />
              <span>Hub de Busca Direta nos Marketplaces</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-sand-900">
              Garimpe "<span className="text-treasure-600">{queryToSearch}</span>" com 1 clique nas lojas
            </h2>
            <p className="text-xs sm:text-sm text-sand-600 mt-1">
              Acesse a pesquisa oficial já filtrada com menor preço nos principais e-commerces:
            </p>
          </div>

          {/* Quick Input to customize query */}
          <div className="flex items-center gap-2 max-w-sm w-full">
            <div className="relative flex-1">
              <input
                type="text"
                value={customTerm}
                onChange={(e) => setCustomTerm(e.target.value)}
                placeholder="Mudar termo de busca..."
                className="w-full text-xs py-2 pl-8 pr-3 rounded-xl border border-sand-300 bg-white focus:outline-none focus:border-treasure-500 shadow-2xs"
              />
              <Search className="w-3.5 h-3.5 text-sand-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>

        {/* Marketplace Launch Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {MARKETPLACES.map((store) => {
            const searchUrl = store.getSearchUrl(queryToSearch);

            return (
              <div 
                key={store.id} 
                className="bg-white rounded-2xl p-4 border border-sand-200/90 hover:border-treasure-400 hover:shadow-warm transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Badge & Name */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-sand-900 group-hover:text-treasure-700 transition-colors">
                      {store.shortName}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${store.badgeBg}`}>
                      {store.badgeText}
                    </span>
                  </div>

                  {/* Highlights */}
                  <div className="text-[11px] text-sand-500 mb-3 space-y-1">
                    <p className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>Nota {store.trustScore}/5.0</span>
                    </p>
                    <p className="text-[10px] text-sand-400 line-clamp-1">
                      {store.shippingInfo}
                    </p>
                  </div>
                </div>

                {/* Direct Action Button */}
                <a
                  href={searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-sand-100 hover:bg-treasure-600 text-sand-800 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-2xs group-hover:shadow-sm"
                >
                  <span>Buscar na {store.shortName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Trust disclaimer */}
        <div className="mt-4 flex items-center justify-between text-[11px] text-sand-500 px-1">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-treasure-500" />
            Links diretos ordenam automaticamente pelo <strong>menor preço</strong> e relevância em cada loja.
          </span>
          <span className="hidden sm:inline text-sand-400">
            Mais de 10.000 buscas realizadas hoje
          </span>
        </div>

      </div>
    </section>
  );
}
