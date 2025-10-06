import { ArrowLeft, Package, CheckCircle2, Truck, MapPin, Clock, Phone } from 'lucide-react';
import type { Order, OrderStatus } from '../types';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
}

const statusSteps: { status: OrderStatus; label: string; icon: any }[] = [
  { status: 'confirmed', label: 'Confirmée', icon: CheckCircle2 },
  { status: 'preparing', label: 'Préparation', icon: Package },
  { status: 'in_transit', label: 'En livraison', icon: Truck },
  { status: 'delivered', label: 'Livrée', icon: CheckCircle2 },
];

export function OrderTracking({ order, onBack }: OrderTrackingProps) {
  const currentStepIndex = statusSteps.findIndex((step) => step.status === order.status);

  const getStatusColor = (index: number) => {
    if (index < currentStepIndex) return 'bg-sky-600';
    if (index === currentStepIndex) return 'bg-sky-600 animate-pulse';
    return 'bg-gray-300';
  };

  const getLineColor = (index: number) => {
    return index < currentStepIndex ? 'bg-sky-600' : 'bg-gray-300';
  };

  const estimatedTime = order.estimated_delivery_time
    ? new Date(order.estimated_delivery_time)
    : null;
  const now = new Date();
  const minutesRemaining = estimatedTime
    ? Math.max(0, Math.floor((estimatedTime.getTime() - now.getTime()) / 60000))
    : null;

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
            <div>
              <h1 className="text-xl font-bold text-gray-900">Suivi de commande</h1>
              <p className="text-xs text-gray-600">{order.order_number}</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {order.status !== 'delivered' && minutesRemaining !== null && (
            <div className="bg-gradient-to-r from-sky-600 to-yellow-500 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-6 h-6" />
                <h2 className="text-xl font-bold">Livraison en cours</h2>
              </div>
              <p className="text-2xl font-bold mb-1">{minutesRemaining} minutes</p>
              <p className="text-green-100">
                Arrivée estimée à{' '}
                {estimatedTime?.toLocaleTimeString('fr-FR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          )}

          {order.status === 'delivered' && (
            <div className="bg-green-50 rounded-xl border-2 border-green-500 p-6">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
                <h2 className="text-xl font-bold text-green-900">Commande livrée</h2>
              </div>
              <p className="text-green-800">
                Livrée le{' '}
                {order.delivered_at &&
                  new Date(order.delivered_at).toLocaleString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
              </p>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-6">Statut de la commande</h2>
            <div className="relative">
              {statusSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;

                return (
                  <div key={step.status} className="relative">
                    <div className="flex items-center gap-4 pb-8">
                      <div className="relative">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${getStatusColor(
                            index
                          )} transition-colors`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        {index < statusSteps.length - 1 && (
                          <div
                            className={`absolute left-1/2 top-12 w-0.5 h-8 -translate-x-1/2 ${getLineColor(
                              index
                            )} transition-colors`}
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3
                          className={`font-semibold ${
                            isActive ? 'text-gray-900' : 'text-gray-500'
                          }`}
                        >
                          {step.label}
                        </h3>
                        {isCurrent && order.status !== 'delivered' && (
                          <p className="text-sm text-green-600 font-medium">En cours...</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="w-5 h-5 text-gray-600 mt-1" />
              <div className="flex-1">
                <h2 className="font-semibold text-gray-900 mb-2">Adresse de livraison</h2>
                <div className="text-sm text-gray-700">
                  <p className="font-medium">{order.address.label || 'Adresse'}</p>
                  <p>{order.address.address_line1}</p>
                  {order.address.address_line2 && <p>{order.address.address_line2}</p>}
                  <p>
                    {order.address.city} {order.address.postal_code}
                  </p>
                  {order.address.landmark && (
                    <p className="text-gray-600 mt-1">Repère: {order.address.landmark}</p>
                  )}
                </div>
              </div>
            </div>
            {order.special_instructions && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">Instructions: </span>
                  {order.special_instructions}
                </p>
              </div>
            )}
          </div>

          {order.status === 'in_transit' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Truck className="w-5 h-5 text-gray-600" />
                <h2 className="font-semibold text-gray-900">Livreur</h2>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Marc Leblanc</p>
                  <p className="text-sm text-gray-600">En route vers vous</p>
                </div>
                <button className="flex items-center gap-2 bg-sky-600 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
                  <Phone className="w-4 h-4" />
                  Appeler
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Articles commandés</h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.product_name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">{item.product_name}</h3>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm text-gray-600">Qté: {item.quantity}</span>
                      <span className="font-semibold text-gray-900">
                        {item.total_price.toFixed(2)}€
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t space-y-2 text-sm">
              <div className="flex justify-between text-gray-700">
                <span>Sous-total</span>
                <span>{order.subtotal.toFixed(2)}€</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Réduction</span>
                  <span>-{order.discount.toFixed(2)}€</span>
                </div>
              )}
              <div className="flex justify-between text-gray-700">
                <span>Frais de livraison</span>
                <span>{order.delivery_fee.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>TVA</span>
                <span>{order.tax.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span>{order.total.toFixed(2)}€</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Mode de paiement</span>
              <span className="font-medium text-gray-900">
                {order.payment_method === 'card'
                  ? 'Carte bancaire'
                  : order.payment_method === 'upi'
                  ? 'UPI'
                  : 'Paiement à la livraison'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-gray-600">Statut du paiement</span>
              <span
                className={`font-medium ${
                  order.payment_status === 'completed'
                    ? 'text-green-600'
                    : order.payment_status === 'pending'
                    ? 'text-orange-600'
                    : 'text-red-600'
                }`}
              >
                {order.payment_status === 'completed'
                  ? 'Payé'
                  : order.payment_status === 'pending'
                  ? 'En attente'
                  : 'Échoué'}
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
