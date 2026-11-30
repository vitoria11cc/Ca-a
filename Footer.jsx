import React from 'react';
import { Compass, ShieldCheck, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { MARKETPLACES } from '../data/marketplaces';

export default function Footer() {
  return (
    <footer className="bg-sand-900 text-sand-300 pt-14 pb-8 border-t border-sand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-sand-800/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-treasure-500 to-treasure-700 flex items-center justify-center shadow-lg shadow-treasure-500/20">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-black text-2xl tracking-tight text-white">
                Caça ao <span className="text-treasure-400">Tesouro</span>
              </span>
            </div>

            <p className="text-xs text-sand-400 leading-relaxed max-w-sm">
              O seu comparador de preços inteligente. Monitoramos simultaneamente grandes e-commerces brasileiros para garantir que você compre pelo menor valor real do mercado.
            </p>

            <div className="flex items-center gap-2 text-xs text-sand-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Pesquisa 100% gratuita e independente</span>
            </div>
          </div>

          {/* Marketplaces Monitored */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Lojas Monitoradas
            </h4>
            <ul className="space-y-2 text-xs">
              {MARKETPLACES.map((m) => (
                <li key={m.id}>
                  <a 
                    href={m.getSearchUrl('ofertas')} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-treasure-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>{m.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Categorias Populares
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-treasure-300 transition-colors">Smartphones & Celulares</a></li>
              <li><a href="#" className="hover:text-treasure-300 transition-colors">Notebooks & Informática</a></li>
              <li><a href="#" className="hover:text-treasure-300 transition-colors">Smart TVs 4K & OLED</a></li>
              <li><a href="#" className="hover:text-treasure-300 transition-colors">PlayStation 5 & Games</a></li>
              <li><a href="#" className="hover:text-treasure-300 transition-colors">Air Fryers & Cozinha</a></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Radar de Ofertas
            </h4>
            <p className="text-xs text-sand-400">
              Receba os melhores tesouros garimpados diretamente no seu e-mail.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Inscrição confirmada no Radar de Ofertas!'); }} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Seu melhor e-mail..."
                className="w-full text-xs px-3 py-2 rounded-xl bg-sand-800 border border-sand-700 text-white placeholder-sand-500 focus:outline-none focus:border-treasure-400"
              />
              <button
                type="submit"
                className="w-full py-2 bg-treasure-600 hover:bg-treasure-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Inscrever-se Grátis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-sand-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Caça ao Tesouro — Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1">
            Feito com carinho para quem ama pagar barato <Heart className="w-3.5 h-3.5 text-treasure-500 fill-treasure-500" />
          </p>
        </div>

      </div>
    </footer>
  );
}
