import React, { useState } from 'react';
import { 
  X, 
  Bell, 
  CheckCircle2, 
  DollarSign, 
  Mail, 
  Phone, 
  TrendingDown, 
  Sparkles 
} from 'lucide-react';

export default function PriceAlertModal({
  product,
  onClose,
  onSuccess
}) {
  const [targetPrice, setTargetPrice] = useState(
    product ? Math.round(product.bestPrice * 0.9) : 1000
  );
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitted(true);
    setTimeout(() => {
      onSuccess?.({
        productTitle: product ? product.title : 'Busca Geral',
        targetPrice,
        email
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-sand-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-3xl max-w-md w-full shadow-2xl border border-sand-200 z-10 p-6 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-sand-100 text-sand-500"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-treasure-100 text-treasure-600">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-sand-900">
                  Criar Alerta de Preço
                </h3>
                <p className="text-xs text-sand-500">
                  Avisamos assim que o preço atingir o seu objetivo!
                </p>
              </div>
            </div>

            {/* Product context card if provided */}
            {product && (
              <div className="bg-sand-50 p-3 rounded-xl border border-sand-200 flex items-center gap-3 mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-12 h-12 object-contain rounded-lg bg-white p-1"
                />
                <div className="text-xs">
                  <h4 className="font-bold text-sand-900 line-clamp-1">{product.title}</h4>
                  <p className="text-sand-500 mt-0.5">
                    Menor preço atual: <strong className="text-treasure-600">R$ {product.bestPrice.toLocaleString('pt-BR')}</strong>
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Target Price */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sand-700 mb-1.5">
                  Quero ser avisado quando o preço chegar a:
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-2.5 text-treasure-600 font-bold text-xs">
                    R$
                  </div>
                  <input
                    type="number"
                    step="10"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(Number(e.target.value))}
                    required
                    className="w-full pl-9 pr-3 py-2 text-sm font-bold text-sand-900 rounded-xl border border-sand-300 focus:outline-none focus:border-treasure-500 focus:ring-2 focus:ring-treasure-500/20"
                  />
                </div>
                {product && (
                  <p className="text-[11px] text-emerald-700 font-medium mt-1 flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" />
                    Isso representa uma economia adicional de R$ {(product.bestPrice - targetPrice > 0 ? product.bestPrice - targetPrice : 0).toLocaleString('pt-BR')}!
                  </p>
                )}
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sand-700 mb-1.5">
                  Seu E-mail:
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-2.5 text-sand-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemplo@gmail.com"
                    className="w-full pl-9 pr-3 py-2 text-xs text-sand-900 rounded-xl border border-sand-300 focus:outline-none focus:border-treasure-500"
                  />
                </div>
              </div>

              {/* WhatsApp Input (Optional) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-sand-700 mb-1.5">
                  WhatsApp (Opcional):
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-2.5 text-sand-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full pl-9 pr-3 py-2 text-xs text-sand-900 rounded-xl border border-sand-300 focus:outline-none focus:border-treasure-500"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-treasure-600 hover:bg-treasure-700 active:bg-treasure-800 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Criar Alerta Gratuito</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Success State */
          <div className="text-center py-6 space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-display font-bold text-xl text-sand-900">
              Alerta Criado com Sucesso!
            </h3>
            <p className="text-xs text-sand-600 max-w-xs mx-auto">
              Nosso radar está monitorando os marketplaces. Avisaremos em <strong>{email}</strong> assim que o preço bater R$ {targetPrice.toLocaleString('pt-BR')}.
            </p>
            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-sand-200 hover:bg-sand-300 text-sand-800 text-xs font-bold rounded-xl"
              >
                Entendido
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
