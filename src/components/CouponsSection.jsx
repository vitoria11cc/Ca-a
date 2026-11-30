import React, { useState } from 'react';
import { 
  Ticket, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  Clock 
} from 'lucide-react';
import { COUPONS } from '../data/coupons';

export default function CouponsSection() {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <section id="cupons" className="py-12 bg-sand-100/70 border-t border-sand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-treasure-100 border border-treasure-300 text-treasure-900 text-xs font-bold mb-2">
              <Ticket className="w-3.5 h-3.5 text-treasure-600" />
              <span>Economia Extra</span>
            </div>
            
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-sand-900 tracking-tight">
              Baú de Cupons & Códigos Verificados
            </h2>
            <p className="text-xs sm:text-sm text-sand-600 mt-1">
              Copie o cupom e aplique na finalização do seu carrinho nas lojas parceiras.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Todos os cupons testados e ativos hoje</span>
          </div>
        </div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {COUPONS.map((coupon) => {
            const isCopied = copiedCode === coupon.code;

            return (
              <div
                key={coupon.id}
                className="bg-white rounded-2xl p-5 border border-dashed border-sand-300 hover:border-treasure-400 hover:shadow-warm transition-all flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Decorative left/right notch */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-sand-100 border border-sand-200" />
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-sand-100 border border-sand-200" />

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase text-sand-400 tracking-wider">
                      {coupon.storeName}
                    </span>
                    <span className="text-[10px] font-bold text-treasure-700 bg-treasure-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {coupon.expires}
                    </span>
                  </div>

                  <div className="font-display text-2xl font-black text-sand-900 mb-1">
                    {coupon.discount}
                  </div>

                  <p className="text-xs text-sand-600 leading-relaxed mb-4">
                    {coupon.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-sand-100">
                  {/* Code box */}
                  <div className="flex-1 flex items-center justify-between px-3 py-2 bg-sand-50 rounded-xl border border-sand-200 font-mono text-xs font-bold text-sand-800">
                    <span>{coupon.code}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(coupon.code)}
                      className="p-1 rounded-md hover:bg-sand-200 text-sand-500 hover:text-treasure-600 transition-colors"
                      title="Copiar código"
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Copy button */}
                  <button
                    type="button"
                    onClick={() => handleCopy(coupon.code)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-treasure-600 hover:bg-treasure-700 text-white shadow-xs'
                    }`}
                  >
                    {isCopied ? 'Copiado!' : 'Copiar'}
                  </button>

                  {/* Open store link */}
                  <a
                    href={coupon.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-sand-100 hover:bg-sand-200 text-sand-600 transition-colors"
                    title={`Abrir ${coupon.storeName}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
