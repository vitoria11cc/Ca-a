import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarketplaceSearchHub from './components/MarketplaceSearchHub';
import CategoryBar from './components/CategoryBar';
import DealsSection from './components/DealsSection';
import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import PriceAlertModal from './components/PriceAlertModal';
import CompareDrawer from './components/CompareDrawer';
import CouponsSection from './components/CouponsSection';
import Footer from './components/Footer';

import { PRODUCTS } from './data/products';
import { MARKETPLACES } from './data/marketplaces';
import { 
  SlidersHorizontal, 
  ArrowUpDown, 
  Grid3X3, 
  List, 
  Sparkles, 
  Frown, 
  CheckCircle2,
  Store,
  RotateCcw
} from 'lucide-react';

export default function App() {
  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 15000 });
  const [selectedStores, setSelectedStores] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSellerTypes, setSelectedSellerTypes] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [onlyFreeShipping, setOnlyFreeShipping] = useState(false);
  const [onlyGoldenFinds, setOnlyGoldenFinds] = useState(false);

  // Sorting & Layout
  const [sortBy, setSortBy] = useState('price-asc'); // 'price-asc' | 'price-desc' | 'discount' | 'rating'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Modals & Drawers
  const [selectedProductDetail, setSelectedProductDetail] = useState(null);
  const [alertProduct, setAlertProduct] = useState(null);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Extract available brands
  const availableBrands = useMemo(() => {
    const brandsSet = new Set(PRODUCTS.map((p) => p.brand));
    return Array.from(brandsSet).sort();
  }, []);

  // Compute store offer counts
  const storeCounts = useMemo(() => {
    const counts = {};
    MARKETPLACES.forEach((m) => { counts[m.id] = 0; });
    PRODUCTS.forEach((p) => {
      p.stores.forEach((s) => {
        if (counts[s.storeId] !== undefined) {
          counts[s.storeId] += 1;
        }
      });
    });
    return counts;
  }, []);

  // Compute category counts
  const countsByCategory = useMemo(() => {
    const counts = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(term);
        const matchesBrand = product.brand.toLowerCase().includes(term);
        const matchesSpecs = product.specs.some((s) => s.toLowerCase().includes(term));
        if (!matchesTitle && !matchesBrand && !matchesSpecs) return false;
      }

      // 2. Category
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // 3. Price range
      if (product.bestPrice < priceRange.min || product.bestPrice > priceRange.max) {
        return false;
      }

      // 4. Stores filter (product must have an offer in at least one selected store)
      if (selectedStores.length > 0) {
        const hasStore = product.stores.some((s) => selectedStores.includes(s.storeId));
        if (!hasStore) return false;
      }

      // 5. Brands filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }

      // 6. Seller types filter
      if (selectedSellerTypes.length > 0) {
        const hasSellerType = product.stores.some((s) => selectedSellerTypes.includes(s.sellerType));
        if (!hasSellerType) return false;
      }

      // 7. Rating
      if (minRating > 0 && product.rating < minRating) {
        return false;
      }

      // 8. Free shipping
      if (onlyFreeShipping) {
        const hasFreeShipping = product.stores.some((s) => s.freeShipping);
        if (!hasFreeShipping) return false;
      }

      // 9. Golden finds
      if (onlyGoldenFinds && !product.isGoldenFind) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.bestPrice - b.bestPrice;
      if (sortBy === 'price-desc') return b.bestPrice - a.bestPrice;
      if (sortBy === 'discount') {
        const discountA = (a.originalPrice - a.bestPrice) / a.originalPrice;
        const discountB = (b.originalPrice - b.bestPrice) / b.originalPrice;
        return discountB - discountA;
      }
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [
    searchTerm,
    selectedCategory,
    priceRange,
    selectedStores,
    selectedBrands,
    selectedSellerTypes,
    minRating,
    onlyFreeShipping,
    onlyGoldenFinds,
    sortBy
  ]);

  // Handlers for toggles
  const toggleStore = (storeId) => {
    setSelectedStores((prev) => 
      prev.includes(storeId) ? prev.filter((id) => id !== storeId) : [...prev, storeId]
    );
  };

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleSellerType = (typeId) => {
    setSelectedSellerTypes((prev) =>
      prev.includes(typeId) ? prev.filter((t) => t !== typeId) : [...prev, typeId]
    );
  };

  const clearAllFilters = () => {
    setPriceRange({ min: 0, max: 15000 });
    setSelectedStores([]);
    setSelectedBrands([]);
    setSelectedSellerTypes([]);
    setMinRating(0);
    setOnlyFreeShipping(false);
    setOnlyGoldenFinds(false);
    setSearchTerm('');
    setSelectedCategory('all');
    showToast('Filtros restaurados!');
  };

  // Compare handler
  const handleToggleCompare = (product) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`Removido da comparação: ${product.title.slice(0, 25)}...`);
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        showToast('Máximo de 4 produtos para comparação simultânea.');
        return prev;
      }
      showToast(`Adicionado ao comparador! (${prev.length + 1}/4)`);
      return [...prev, product];
    });
  };

  const handleOpenAlert = (product = null) => {
    setAlertProduct(product);
    setIsAlertModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-sand-50 flex flex-col font-sans selection:bg-treasure-200 selection:text-treasure-900">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-sand-900 text-white text-xs font-bold py-2.5 px-5 rounded-2xl shadow-2xl flex items-center gap-2 border border-sand-700 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navbar with brand, search & compare count */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        compareList={compareList}
        setIsCompareOpen={setIsCompareOpen}
        onOpenAlertModal={handleOpenAlert}
        totalProductsCount={PRODUCTS.length}
      />

      {/* Hero Section */}
      <Hero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onQuickSearch={(query) => setSearchTerm(query)}
      />

      {/* Direct Marketplace Search Hub */}
      <MarketplaceSearchHub activeSearchTerm={searchTerm} />

      {/* Category Pills Bar */}
      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        countsByCategory={countsByCategory}
      />

      {/* Deals & "Achados de Ouro" Highlights Section */}
      <DealsSection
        products={PRODUCTS}
        onOpenDetails={setSelectedProductDetail}
        onOpenAlert={handleOpenAlert}
        onToggleCompare={handleToggleCompare}
        compareList={compareList}
      />

      {/* Main Catalog with Filters & Product Grid */}
      <main id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        
        {/* Catalog Control Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-sand-200">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-sand-900 tracking-tight flex items-center gap-2">
              <span>Radar de Produtos</span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sand-200 text-sand-700">
                {filteredProducts.length} itens encontrados
              </span>
            </h2>
            {searchTerm && (
              <p className="text-xs text-sand-500 mt-0.5">
                Filtrando por: "<span className="text-treasure-600 font-bold">{searchTerm}</span>"
              </p>
            )}
          </div>

          {/* Controls: Mobile Filters Trigger, Sort & View Mode */}
          <div className="flex items-center gap-2.5">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden px-3 py-2 rounded-xl border border-sand-300 bg-white text-sand-800 text-xs font-bold flex items-center gap-1.5 shadow-2xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-treasure-600" />
              <span>Filtros</span>
            </button>

            {/* Sort Select */}
            <div className="relative flex items-center">
              <span className="text-sand-400 absolute left-3 pointer-events-none">
                <ArrowUpDown className="w-3.5 h-3.5 text-treasure-600" />
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-8 pr-8 py-2 bg-white text-xs font-semibold rounded-xl border border-sand-300 text-sand-800 focus:outline-none focus:border-treasure-500 cursor-pointer shadow-2xs appearance-none"
              >
                <option value="price-asc">Menor Preço Primeiro</option>
                <option value="price-desc">Maior Preço Primeiro</option>
                <option value="discount">Maior Desconto %</option>
                <option value="rating">Melhor Avaliação</option>
              </select>
            </div>

            {/* View Mode Toggle (Grid vs List) */}
            <div className="hidden sm:flex items-center p-1 bg-white rounded-xl border border-sand-200 shadow-2xs">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-treasure-600 text-white' : 'text-sand-400 hover:text-sand-700'
                }`}
                title="Modo Grade"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-treasure-600 text-white' : 'text-sand-400 hover:text-sand-700'
                }`}
                title="Modo Lista"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Layout: Sidebar + Grid */}
        <div className="flex items-start gap-8">
          
          {/* Advanced Filter Sidebar */}
          <FilterSidebar
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedStores={selectedStores}
            toggleStore={toggleStore}
            selectedBrands={selectedBrands}
            toggleBrand={toggleBrand}
            selectedSellerTypes={selectedSellerTypes}
            toggleSellerType={toggleSellerType}
            minRating={minRating}
            setMinRating={setMinRating}
            onlyFreeShipping={onlyFreeShipping}
            setOnlyFreeShipping={setOnlyFreeShipping}
            onlyGoldenFinds={onlyGoldenFinds}
            setOnlyGoldenFinds={setOnlyGoldenFinds}
            clearAllFilters={clearAllFilters}
            availableBrands={availableBrands}
            storeCounts={storeCounts}
            isOpenMobile={isMobileFiltersOpen}
            onCloseMobile={() => setIsMobileFiltersOpen(false)}
          />

          {/* Catalog Listings */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                  : 'space-y-4'
              }>
                {filteredProducts.map((product) => {
                  const isCompared = compareList.some((p) => p.id === product.id);

                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetails={setSelectedProductDetail}
                      onOpenAlert={handleOpenAlert}
                      onToggleCompare={handleToggleCompare}
                      isCompared={isCompared}
                    />
                  );
                })}
              </div>
            ) : (
              /* Empty Search / Filters Result State */
              <div className="bg-white rounded-3xl p-12 text-center border border-sand-200/90 shadow-warm">
                <div className="w-16 h-16 rounded-full bg-sand-100 flex items-center justify-center mx-auto mb-4 text-sand-400">
                  <Frown className="w-8 h-8 text-treasure-500" />
                </div>
                <h3 className="font-display font-bold text-lg text-sand-900 mb-1">
                  Nenhum tesouro encontrado com esses filtros
                </h3>
                <p className="text-xs text-sand-500 max-w-sm mx-auto mb-6">
                  Tente ampliar a faixa de preço, selecionar outras marcas ou limpar os filtros para visualizar mais ofertas.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-5 py-2.5 rounded-xl bg-treasure-600 hover:bg-treasure-700 text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Limpar Todos os Filtros</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Coupons Section */}
      <CouponsSection />

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      {selectedProductDetail && (
        <ProductDetailModal
          product={selectedProductDetail}
          onClose={() => setSelectedProductDetail(null)}
          onOpenAlert={handleOpenAlert}
          onToggleCompare={handleToggleCompare}
          isCompared={compareList.some((p) => p.id === selectedProductDetail.id)}
        />
      )}

      {isAlertModalOpen && (
        <PriceAlertModal
          product={alertProduct}
          onClose={() => setIsAlertModalOpen(false)}
          onSuccess={(data) => {
            setIsAlertModalOpen(false);
            showToast(`Alerta salvo para R$ ${data.targetPrice}! Avisaremos em breve.`);
          }}
        />
      )}

      <CompareDrawer
        compareList={compareList}
        isOpen={isCompareOpen}
        setIsOpen={setIsCompareOpen}
        onRemoveItem={(id) => handleToggleCompare({ id })}
        onClearAll={() => setCompareList([])}
      />

    </div>
  );
}
