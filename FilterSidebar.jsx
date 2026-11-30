import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  RotateCcw, 
  X, 
  Check, 
  Star, 
  Truck, 
  Sparkles, 
  Store, 
  Tag, 
  Building2, 
  Search,
  DollarSign
} from 'lucide-react';
import { MARKETPLACES } from '../data/marketplaces';

export default function FilterSidebar({
  priceRange,
  setPriceRange,
  selectedStores,
  toggleStore,
  selectedBrands,
  toggleBrand,
  selectedSellerTypes,
  toggleSellerType,
  minRating,
  setMinRating,
  onlyFreeShipping,
  setOnlyFreeShipping,
  onlyGoldenFinds,
  setOnlyGoldenFinds,
  clearAllFilters,
  availableBrands = [],
  storeCounts = {},
  isOpenMobile,
  onCloseMobile
}) {
  const [brandSearch, setBrandSearch] = useState('');

  const SELLER_TYPES = [
    { id: 'Oficial', label: 'Lojas Oficiais da Marca', desc: 'Direto do fabricante' },
    { id: 'Verificado', label: 'Vendedores Verificados', desc: 'Platinum / Mercado Líder' },
  ];

  const PRICE_PRESETS = [
    { label: 'Até R$ 500', min: 0, max: 500 },
    { label: 'R$ 500 – R$ 2.000', min: 500, max: 2000 },
    { label: 'R$ 2.000 – R$ 5.000', min: 2000, max: 5000 },
    { label: 'Acima de R$ 5.000', min: 5000, max: 15000 },
  ];

  const filteredBrands = availableBrands.filter((b) => 
    b.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const activeFiltersCount = 
    (priceRange.min > 0 || priceRange.max < 15000 ? 1 : 0) +
    selectedStores.length +
    selectedBrands.length +
    selectedSellerTypes.length +
    (minRating > 0 ? 1 : 0) +
    (onlyFreeShipping ? 1 : 0) +
    (onlyGoldenFinds ? 1 : 0);

  const content = (
    <div className="space-y-6">
      
      {/* Top Header of Filters */}
      <div className="flex items-center justify-between pb-4 border-b border-sand-200">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-treasure-600" />
          <h3 className="font-display font-bold text-base text-sand-900">
            Filtros Personalizados
          </h3>
          {activeFiltersCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-treasure-600 text-white text-[11px] font-bold flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </div>

        {activeFiltersCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-xs text-treasure-600 hover:text-treasure-800 font-semibold flex items-center gap-1 hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Limpar</span>
          </button>
        )}
      </div>

      {/* Special Highlights Toggle */}
      <div className="space-y-2">
        <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-treasure-50/80 border border-treasure-200 hover:border-treasure-300 cursor-pointer transition-all">
          <input
            type="checkbox"
            checked={onlyGoldenFinds}
            onChange={(e) => setOnlyGoldenFinds(e.target.checked)}
            className="w-4 h-4 text-treasure-600 rounded border-sand-300 focus:ring-treasure-500 accent-treasure-600"
          />
          <Sparkles className="w-4 h-4 text-treasure-600 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-treasure-950 block">Apenas Achados de Ouro</span>
            <span className="text-[10px] text-treasure-700">Preços bem abaixo do histórico</span>
          </div>
        </label>

        <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-sand-200 hover:border-treasure-300 cursor-pointer transition-all">
          <input
            type="checkbox"
            checked={onlyFreeShipping}
            onChange={(e) => setOnlyFreeShipping(e.target.checked)}
            className="w-4 h-4 text-treasure-600 rounded border-sand-300 focus:ring-treasure-500 accent-treasure-600"
          />
          <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-sand-900 block">Frete Grátis</span>
            <span className="text-[10px] text-sand-500">Envio sem custo na menor oferta</span>
          </div>
        </label>
      </div>

      {/* 1. Price Filter (Custom range + quick presets) */}
      <div className="pt-2 border-t border-sand-200/80">
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-sand-700 flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-treasure-600" />
            <span>Faixa de Preço</span>
          </label>
          <span className="text-[11px] font-semibold text-treasure-700">
            R$ {priceRange.min} – {priceRange.max >= 15000 ? 'R$ 15.000+' : `R$ ${priceRange.max}`}
          </span>
        </div>

        {/* Inputs Min and Max */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div>
            <span className="text-[10px] text-sand-500 font-medium block mb-1">Mínimo (R$)</span>
            <input
              type="number"
              min="0"
              max={priceRange.max - 50}
              step="50"
              value={priceRange.min}
              onChange={(e) => setPriceRange({ ...priceRange, min: Math.max(0, Number(e.target.value)) })}
              className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-sand-300 bg-white focus:outline-none focus:border-treasure-500 text-sand-900"
            />
          </div>
          <div>
            <span className="text-[10px] text-sand-500 font-medium block mb-1">Máximo (R$)</span>
            <input
              type="number"
              min={priceRange.min + 50}
              max="20000"
              step="50"
              value={priceRange.max}
              onChange={(e) => setPriceRange({ ...priceRange, max: Math.max(priceRange.min + 50, Number(e.target.value)) })}
              className="w-full text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-sand-300 bg-white focus:outline-none focus:border-treasure-500 text-sand-900"
            />
          </div>
        </div>

        {/* Range Slider */}
        <input
          type="range"
          min="0"
          max="15000"
          step="100"
          value={priceRange.max}
          onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
          className="w-full h-1.5 bg-sand-200 rounded-lg appearance-none cursor-pointer accent-treasure-600 mb-3"
        />

        {/* Quick price presets */}
        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const isPresetActive = priceRange.min === preset.min && priceRange.max === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPriceRange({ min: preset.min, max: preset.max })}
                className={`text-[11px] py-1 px-2 rounded-md font-medium text-left transition-colors border ${
                  isPresetActive
                    ? 'bg-treasure-100 text-treasure-900 border-treasure-300 font-bold'
                    : 'bg-white hover:bg-sand-100 text-sand-600 border-sand-200'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Marketplaces & Stores */}
      <div className="pt-2 border-t border-sand-200/80">
        <label className="text-xs font-bold uppercase tracking-wider text-sand-700 flex items-center justify-between mb-2.5">
          <span className="flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5 text-treasure-600" />
            <span>Lojas & Marketplaces</span>
          </span>
          {selectedStores.length > 0 && (
            <span className="text-[10px] text-treasure-600 font-semibold">
              {selectedStores.length} selecionadas
            </span>
          )}
        </label>

        <div className="space-y-1.5">
          {MARKETPLACES.map((store) => {
            const isChecked = selectedStores.includes(store.id);
            const count = storeCounts[store.id] || 0;

            return (
              <label
                key={store.id}
                className={`flex items-center justify-between p-2 rounded-xl border text-xs cursor-pointer transition-colors ${
                  isChecked
                    ? 'bg-treasure-50/70 border-treasure-300 text-treasure-950 font-semibold'
                    : 'bg-white hover:bg-sand-100 border-sand-200/90 text-sand-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleStore(store.id)}
                    className="w-3.5 h-3.5 rounded border-sand-300 text-treasure-600 focus:ring-treasure-500 accent-treasure-600"
                  />
                  <span>{store.name}</span>
                </div>
                <span className="text-[10px] text-sand-400 font-medium">
                  {count} ofertas
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 3. Brands */}
      <div className="pt-2 border-t border-sand-200/80">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold uppercase tracking-wider text-sand-700 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-treasure-600" />
            <span>Marcas</span>
          </label>
          {selectedBrands.length > 0 && (
            <span className="text-[10px] text-treasure-600 font-semibold">
              {selectedBrands.length} ativas
            </span>
          )}
        </div>

        {/* Small filter input for brands */}
        <div className="relative mb-2">
          <input
            type="text"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            placeholder="Filtrar marcas..."
            className="w-full text-xs pl-7 pr-2 py-1 rounded-lg border border-sand-200 bg-white focus:outline-none focus:border-treasure-500"
          />
          <Search className="w-3 h-3 text-sand-400 absolute left-2 top-2" />
        </div>

        <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
          {filteredBrands.map((brand) => {
            const isChecked = selectedBrands.includes(brand);

            return (
              <label
                key={brand}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                  isChecked
                    ? 'bg-treasure-100 text-treasure-950 font-bold'
                    : 'hover:bg-sand-100 text-sand-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleBrand(brand)}
                    className="w-3.5 h-3.5 rounded border-sand-300 text-treasure-600 focus:ring-treasure-500 accent-treasure-600"
                  />
                  <span>{brand}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 4. Seller Verification Type */}
      <div className="pt-2 border-t border-sand-200/80">
        <label className="text-xs font-bold uppercase tracking-wider text-sand-700 flex items-center gap-1.5 mb-2.5">
          <Building2 className="w-3.5 h-3.5 text-treasure-600" />
          <span>Tipo de Vendedor</span>
        </label>

        <div className="space-y-1.5">
          {SELLER_TYPES.map((type) => {
            const isChecked = selectedSellerTypes.includes(type.id);

            return (
              <label
                key={type.id}
                className={`flex items-start gap-2 p-2 rounded-xl border text-xs cursor-pointer transition-colors ${
                  isChecked
                    ? 'bg-treasure-50 border-treasure-300 text-treasure-950 font-medium'
                    : 'bg-white hover:bg-sand-100 border-sand-200/90 text-sand-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleSellerType(type.id)}
                  className="w-3.5 h-3.5 mt-0.5 rounded border-sand-300 text-treasure-600 focus:ring-treasure-500 accent-treasure-600"
                />
                <div>
                  <span className="block font-semibold">{type.label}</span>
                  <span className="text-[10px] text-sand-400">{type.desc}</span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. Rating filter */}
      <div className="pt-2 border-t border-sand-200/80">
        <label className="text-xs font-bold uppercase tracking-wider text-sand-700 flex items-center gap-1.5 mb-2.5">
          <Star className="w-3.5 h-3.5 text-treasure-600" />
          <span>Avaliação Mínima</span>
        </label>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { value: 0, label: 'Todas' },
            { value: 4.0, label: '4.0+ ★' },
            { value: 4.8, label: '4.8+ ★' },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setMinRating(item.value)}
              className={`py-1.5 px-2 rounded-lg text-xs font-semibold text-center border transition-all ${
                minRating === item.value
                  ? 'bg-treasure-600 text-white border-treasure-600 shadow-xs'
                  : 'bg-white hover:bg-sand-100 text-sand-700 border-sand-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-28 bg-white/80 backdrop-blur-md rounded-2xl border border-sand-200/90 p-5 shadow-warm">
          {content}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div 
            className="fixed inset-0 bg-sand-900/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-5 overflow-y-auto z-10 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-sand-200">
              <span className="font-bold text-sand-900 text-sm">Filtros de Busca</span>
              <button
                onClick={onCloseMobile}
                className="p-1 rounded-lg hover:bg-sand-100 text-sand-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
            <div className="mt-6 pt-4 border-t border-sand-200">
              <button
                onClick={onCloseMobile}
                className="w-full py-2.5 bg-treasure-600 hover:bg-treasure-700 text-white font-bold text-xs rounded-xl shadow-md"
              >
                Ver Produtos Filtrados
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
