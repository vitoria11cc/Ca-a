import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ExternalLink, 
  Scale, 
  Bell, 
  TrendingDown, 
  Truck, 
  ShieldCheck, 
  Store, 
  CheckCircle2, 
  Sparkles,
  Info,
  Calendar,
  Calculator
} from 'lucide-react';

export default function ProductDetailModal({
  product,
  onClose,
  onOpenAlert,
  onToggleCompare,
  isCompared
}) {
  const [activeTab, setActiveTab] = useState('stores'); // 'stores' | 'history' | 'specs'
  const [cep, setCep] = useState('');
  const [shippingResult, setShippingResult] = useState(null);

  if (!product) return null;

  // Calculate thermometer status
  const priceDiff = ((product.bestPrice - product.averagePrice) / product.averagePrice) * 100;
  const isExcellentPrice = product.bestPrice <= product.lowestHistoricalPrice * 1.05;

  const handleCalculateShipping = (e) => {
    e.preventDefault();
    if (cep.length >= 8) {
      setShippingResult({
        express: 'Receba em até 2 dias úteis - R$ 14,90 (Grátis no Prime / Meli+)',
        normal: 'Receba em até 5 dias úteis - Frete Grátis'
      });
    }
  };

  // SVG Chart calculation for 6 months
  const prices = product.priceHistory.map((p) => p.price);
  const minPrice = Math.min(...prices) * 0.95;
  const maxPrice = Math.max(...prices) * 1.05;
  const chartHeight = 160;
  const chartWidth = 500;

  const points = product.priceHistory.map((item, index) => {
    const x = (index / (product.priceHistory.length - 1)) * (chartWidth - 60) + 30;
    const y = chartHeight - ((item.price - minPrice) / (maxPrice - minPrice)) * (chartHeight - 40) - 20;
    return { x, y, month: item.month, price: item.price };
  });

  const pathData = points.reduce((acc, point, i) => {
    return i === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`;
  }, '');

  const areaData = `${pathData} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-sand-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-sand-200 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-sand-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-sand-100 text-sand-700">
              {product.brand}
            </span>
            {product.isGoldenFind && (
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-md bg-amber-500 text-white flex items-center gap-1 shadow-xs">
                <Sparkles className="w-3 h-3 text-yellow-200" />
                ACHADO DE OURO
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-sand-100 text-sand-500 hover:text-sand-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Main Top Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Left: Product Image */}
            <div className="md:col-span-5 bg-sand-50 rounded-2xl p-6 border border-sand-200 flex flex-col items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="w-full max-h-64 object-contain rounded-xl"
              />

              <div className="w-full mt-4 pt-4 border-t border-sand-200/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-amber-600 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-sand-400">({product.reviewsCount} avaliações)</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCompare(product)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    isCompared
                      ? 'bg-treasure-100 border-treasure-400 text-treasure-800 font-bold'
                      : 'bg-white hover:bg-sand-100 border-sand-300 text-sand-700'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{isCompared ? 'Comparando' : 'Comparar'}</span>
                </button>
              </div>
            </div>

            {/* Right: Key Price & Thermometer */}
            <div className="md:col-span-7 flex flex-col justify-between h-full space-y-4">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-sand-900 leading-snug">
                  {product.title}
                </h2>

                {/* Price Highlights Box */}
                <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-treasure-50 via-white to-sand-100 border border-treasure-200">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-xs text-sand-500 font-semibold">Menor preço atual encontrado:</span>
                    <span className="text-xs text-sand-400 line-through">
                      R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="text-sm font-bold text-treasure-700">R$</span>
                    <span className="font-display text-3xl font-extrabold text-treasure-600 tracking-tight">
                      {product.bestPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                    <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                      Economia de R$ {(product.originalPrice - product.bestPrice).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <p className="text-xs text-sand-600 font-medium mt-1">
                    Melhor oferta com parcelamento em até 10x ou 12x sem juros.
                  </p>

                  <div className="mt-3 pt-3 border-t border-treasure-100 flex items-center gap-2">
                    <button
                      onClick={() => onOpenAlert(product)}
                      className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-treasure-50 text-treasure-800 border border-treasure-300 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
                    >
                      <Bell className="w-3.5 h-3.5 text-treasure-600" />
                      <span>Criar Alerta de Preço</span>
                    </button>
                  </div>
                </div>

                {/* Termômetro do Tesouro */}
                <div className="mt-4 p-3.5 rounded-xl bg-sand-50 border border-sand-200">
                  <div className="flex items-center justify-between text-xs font-bold mb-2">
                    <span className="flex items-center gap-1.5 text-sand-800">
                      <TrendingDown className="w-4 h-4 text-treasure-600" />
                      Termômetro do Tesouro:
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                      isExcellentPrice ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {isExcellentPrice ? 'Preço Excelente (Hora de Comprar)' : 'Preço Médio Bom'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="bg-white p-2 rounded-lg border border-sand-200">
                      <span className="text-sand-400 block text-[10px]">Mínima Histórica</span>
                      <strong className="text-emerald-700">R$ {product.lowestHistoricalPrice.toLocaleString('pt-BR')}</strong>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-sand-200">
                      <span className="text-sand-400 block text-[10px]">Média 6 Meses</span>
                      <strong className="text-sand-700">R$ {product.averagePrice.toLocaleString('pt-BR')}</strong>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-sand-200">
                      <span className="text-sand-400 block text-[10px]">Menor Hoje</span>
                      <strong className="text-treasure-600">R$ {product.bestPrice.toLocaleString('pt-BR')}</strong>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-sand-200 flex items-center gap-4">
            <button
              onClick={() => setActiveTab('stores')}
              className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === 'stores'
                  ? 'border-treasure-600 text-treasure-600'
                  : 'border-transparent text-sand-500 hover:text-sand-900'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Comparar {product.stores.length} Lojas</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === 'history'
                  ? 'border-treasure-600 text-treasure-600'
                  : 'border-transparent text-sand-500 hover:text-sand-900'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Histórico de 6 Meses</span>
            </button>

            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === 'specs'
                  ? 'border-treasure-600 text-treasure-600'
                  : 'border-transparent text-sand-500 hover:text-sand-900'
              }`}
            >
              <Info className="w-4 h-4" />
              <span>Ficha Técnica</span>
            </button>
          </div>

          {/* TAB 1: Stores Comparison Table */}
          {activeTab === 'stores' && (
            <div className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-sand-200 text-[11px] font-bold uppercase tracking-wider text-sand-400">
                      <th className="py-2.5 px-3">Loja / Marketplace</th>
                      <th className="py-2.5 px-3">Vendedor</th>
                      <th className="py-2.5 px-3">Parcelamento</th>
                      <th className="py-2.5 px-3">Benefícios</th>
                      <th className="py-2.5 px-3 text-right">Preço</th>
                      <th className="py-2.5 px-3 text-center">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-100 text-xs">
                    {product.stores.map((storeOffer, idx) => (
                      <tr 
                        key={storeOffer.storeId}
                        className={`hover:bg-sand-50/90 transition-colors ${
                          idx === 0 ? 'bg-treasure-50/40 font-medium' : ''
                        }`}
                      >
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sand-900">{storeOffer.storeName}</span>
                            {idx === 0 && (
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                Menor Preço
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <div className="flex items-center gap-1 text-sand-700">
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                            <span>{storeOffer.seller}</span>
                          </div>
                        </td>

                        <td className="py-3 px-3 text-sand-600">
                          {storeOffer.installments}
                        </td>

                        <td className="py-3 px-3">
                          <div className="space-y-0.5">
                            {storeOffer.freeShipping && (
                              <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                                <Truck className="w-3 h-3" /> Frete Grátis
                              </span>
                            )}
                            {storeOffer.cashback && (
                              <span className="text-[10px] font-semibold text-treasure-700 block">
                                {storeOffer.cashback}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-3 text-right">
                          <span className="font-display font-extrabold text-sm text-sand-900 block">
                            R$ {storeOffer.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-center">
                          <a
                            href={storeOffer.directUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 py-1.5 px-3 rounded-xl bg-treasure-600 hover:bg-treasure-700 text-white font-bold text-xs transition-colors shadow-2xs"
                          >
                            <span>Ir à Loja</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Shipping Simulator */}
              <div className="bg-sand-50 p-4 rounded-2xl border border-sand-200">
                <form onSubmit={handleCalculateShipping} className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-sand-700">
                    <Truck className="w-4 h-4 text-treasure-600" />
                    <span>Simular Frete & Prazo:</span>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <input
                      type="text"
                      maxLength="9"
                      value={cep}
                      onChange={(e) => setCep(e.target.value.replace(/\D/g, ''))}
                      placeholder="Digite seu CEP..."
                      className="px-3 py-1.5 text-xs rounded-xl border border-sand-300 bg-white focus:outline-none focus:border-treasure-500 w-36"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-sand-200 hover:bg-sand-300 text-sand-800 text-xs font-bold transition-colors"
                    >
                      Calcular
                    </button>
                  </div>
                </form>

                {shippingResult && (
                  <div className="mt-3 pt-3 border-t border-sand-200 text-xs text-sand-700 space-y-1">
                    <p className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {shippingResult.normal}
                    </p>
                    <p className="flex items-center gap-1.5 text-sand-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-treasure-600" />
                      {shippingResult.express}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Historical Chart */}
          {activeTab === 'history' && (
            <div className="bg-sand-50 p-6 rounded-2xl border border-sand-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-bold text-sm text-sand-900">
                    Variação de Preço nos Últimos 6 Meses
                  </h4>
                  <p className="text-xs text-sand-500">
                    Acompanhe se este produto está em momento favorável de compra ou em alta temporária.
                  </p>
                </div>
                <div className="text-right text-xs">
                  <span className="text-sand-400 block">Queda no período:</span>
                  <span className="font-bold text-emerald-700">
                    -R$ {(product.priceHistory[0].price - product.bestPrice).toLocaleString('pt-BR')}
                  </span>
                </div>
              </div>

              {/* Responsive SVG Chart */}
              <div className="w-full overflow-x-auto py-2">
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-44 overflow-visible">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#F97316" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid lines */}
                  <line x1="20" y1="20" x2={chartWidth - 20} y2="20" stroke="#EAE1D5" strokeDasharray="3 3" />
                  <line x1="20" y1={chartHeight / 2} x2={chartWidth - 20} y2={chartHeight / 2} stroke="#EAE1D5" strokeDasharray="3 3" />
                  <line x1="20" y1={chartHeight - 20} x2={chartWidth - 20} y2={chartHeight - 20} stroke="#EAE1D5" />

                  {/* Area */}
                  <path d={areaData} fill="url(#chartGradient)" />

                  {/* Line */}
                  <path d={pathData} fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Points */}
                  {points.map((pt, i) => (
                    <g key={i}>
                      <circle cx={pt.x} cy={pt.y} r="5" fill="#FFF" stroke="#EA580C" strokeWidth="2.5" />
                      <text x={pt.x} y={chartHeight - 5} textAnchor="middle" fontSize="10" fill="#78716C" fontWeight="600">
                        {pt.month}
                      </text>
                      <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="10" fill="#2E261E" fontWeight="700">
                        R$ {pt.price}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="mt-4 p-3 bg-white rounded-xl border border-sand-200 text-xs text-sand-600 flex items-center justify-between">
                <span>🎯 O menor preço registrado já foi de <strong>R$ {product.lowestHistoricalPrice.toLocaleString('pt-BR')}</strong>.</span>
                <span className="font-semibold text-treasure-700">Tendência: Estável em Baixa</span>
              </div>
            </div>
          )}

          {/* TAB 3: Specs List */}
          {activeTab === 'specs' && (
            <div className="bg-sand-50 p-6 rounded-2xl border border-sand-200">
              <h4 className="font-bold text-sm text-sand-900 mb-3">
                Especificações e Destaques do Produto
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-sand-700">
                {product.specs.map((spec, i) => (
                  <li key={i} className="flex items-start gap-2 bg-white p-3 rounded-xl border border-sand-200">
                    <CheckCircle2 className="w-4 h-4 text-treasure-600 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-sand-50 px-6 py-4 border-t border-sand-200 flex items-center justify-between">
          <span className="text-xs text-sand-500">
            Preços monitorados e atualizados pelo radar do <strong>Caça ao Tesouro</strong>.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-sand-200 hover:bg-sand-300 text-sand-800 text-xs font-bold transition-colors"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
}
