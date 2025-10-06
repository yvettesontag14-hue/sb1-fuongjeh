import { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, Wallet, Banknote } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { PaymentMethod } from '../types';

interface CheckoutProps {
  onBack: () => void;
  onPlaceOrder: (paymentMethod: PaymentMethod) => void;
}

export function Checkout({ onBack, onPlaceOrder }: CheckoutProps) {
  const { cart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [specialInstructions, setSpecialInstructions] = useState('');

  const deliveryFee = cart && cart.subtotal > 0 ? 1.99 : 0;
  const tax = cart ? cart.subtotal * 0.055 : 0;
  const total = cart ? cart.subtotal + deliveryFee + tax : 0;

  const handlePlaceOrder = () => {
    onPlaceOrder(paymentMethod);
  };

  const paymentMethods: { id: PaymentMethod; label: string; icon: any }[] = [
    { id: 'card', label: 'Carte bancaire', icon: CreditCard },
    { id: 'upi', label: 'UPI / Paiement mobile', icon: Wallet },
    { id: 'cash_on_delivery', label: 'Paiement à la livraison', icon: Banknote },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Finaliser la commande</h1>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="w-5 h-5 text-green-500 mt-1" />
              <div className="flex-1">
                <h2 className="font-semibold text-gray-900 mb-2">Adresse de livraison</h2>
                <div className="text-sm text-gray-700">
                  <p className="font-medium">Domicile</p>
                  <p>45 Avenue des Champs-Élysées</p>
                  <p>75008 Paris</p>
                </div>
              </div>
              <button className="text-green-500 hover:text-green-600 text-sm font-medium">
                Modifier
              </button>
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                <span className="font-semibold">Livraison en 10-20 minutes</span> - Votre
                commande sera préparée et livrée rapidement
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Articles commandés</h2>
            <div className="space-y-3">
              {cart?.items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  {item.product.images && item.product.images[0] && (
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">{item.product.name}</h3>
                    <p className="text-xs text-gray-600">{item.product.weight_volume}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm text-gray-600">Qté: {item.quantity}</span>
                      <span className="font-semibold text-gray-900">
                        {(item.price * item.quantity).toFixed(2)}€
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Mode de paiement</h2>
            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      paymentMethod === method.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      className="w-5 h-5 text-green-500"
                    />
                    <Icon className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-900">{method.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Instructions spéciales</h2>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Ex: Sonner à l'interphone, laisser devant la porte..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              rows={3}
            />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Détails du paiement</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-700">
                <span>Sous-total</span>
                <span>{cart?.subtotal.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Frais de livraison</span>
                <span>{deliveryFee.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>TVA (5.5%)</span>
                <span>{tax.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-3 border-t">
                <span>Total</span>
                <span>{total.toFixed(2)}€</span>
              </div>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-sky-600 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-sm hover:shadow"
          >
            Passer la commande
          </button>
        </div>
      </main>
    </div>
  );
}
