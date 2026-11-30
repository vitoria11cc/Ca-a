export const MARKETPLACES = [
  {
    id: 'mercadolivre',
    name: 'Mercado Livre',
    shortName: 'Mercado Livre',
    badgeBg: 'bg-yellow-400 text-yellow-950 border-yellow-500',
    accentColor: '#FFE600',
    domain: 'mercadolivre.com.br',
    trustScore: 4.9,
    shippingInfo: 'Envio Full em até 24h',
    badgeText: 'Envio FULL',
    getSearchUrl: (query, sort = 'price_asc') => {
      const q = encodeURIComponent(query);
      return `https://lista.mercadolivre.com.br/${q}_OrderId_PRICE*ASC_NoIndex_True`;
    }
  },
  {
    id: 'amazon',
    name: 'Amazon Brasil',
    shortName: 'Amazon',
    badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
    accentColor: '#FF9900',
    domain: 'amazon.com.br',
    trustScore: 4.9,
    shippingInfo: 'Frete Grátis com Amazon Prime',
    badgeText: 'Prime',
    getSearchUrl: (query, sort = 'price_asc') => {
      const q = encodeURIComponent(query);
      return `https://www.amazon.com.br/s?k=${q}&s=price-asc-rank`;
    }
  },
  {
    id: 'magalu',
    name: 'Magazine Luiza',
    shortName: 'Magalu',
    badgeBg: 'bg-blue-100 text-blue-900 border-blue-300',
    accentColor: '#0086FF',
    domain: 'magazineluiza.com.br',
    trustScore: 4.8,
    shippingInfo: 'Retire grátis na loja ou entrega rápida',
    badgeText: 'Magalu+',
    getSearchUrl: (query, sort = 'price_asc') => {
      const q = encodeURIComponent(query);
      return `https://www.magazineluiza.com.br/busca/${q}/?sort=price`;
    }
  },
  {
    id: 'shopee',
    name: 'Shopee Brasil',
    shortName: 'Shopee',
    badgeBg: 'bg-orange-100 text-orange-900 border-orange-300',
    accentColor: '#EE4D2D',
    domain: 'shopee.com.br',
    trustScore: 4.7,
    shippingInfo: 'Cupons de frete grátis diários',
    badgeText: 'Moedas & Cupons',
    getSearchUrl: (query, sort = 'price_asc') => {
      const q = encodeURIComponent(query);
      return `https://shopee.com.br/search?keyword=${q}&sortBy=price`;
    }
  },
  {
    id: 'kabum',
    name: 'KaBuM!',
    shortName: 'KaBuM!',
    badgeBg: 'bg-orange-50 text-orange-950 border-orange-400',
    accentColor: '#FF6500',
    domain: 'kabum.com.br',
    trustScore: 4.9,
    shippingInfo: 'Especialista em Hardware & Games',
    badgeText: 'Ninja Ninja',
    getSearchUrl: (query, sort = 'price_asc') => {
      const q = encodeURIComponent(query);
      return `https://www.kabum.com.br/busca/${q}?sort=price`;
    }
  },
  {
    id: 'aliexpress',
    name: 'AliExpress Choice',
    shortName: 'AliExpress',
    badgeBg: 'bg-red-100 text-red-900 border-red-300',
    accentColor: '#FF4747',
    domain: 'pt.aliexpress.com',
    trustScore: 4.6,
    shippingInfo: 'Remessa Conforme e entrega sem surpresa',
    badgeText: 'Choice Brasil',
    getSearchUrl: (query, sort = 'price_asc') => {
      const q = encodeURIComponent(query);
      return `https://pt.aliexpress.com/w/wholesale-${q}.html?sortType=price_asc`;
    }
  }
];
