import { Package, CheckCircle2, MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { useState } from 'react';
import type { Delivery, DeliveryStatus } from '../types';
import { mockDeliveries } from '../data/mockData';

export function DeliveryDashboard() {
  const [deliveries] = useState<Delivery[]>(mockDeliveries);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(
    deliveries[0] || null
  );

  const updateDeliveryStatus = (deliveryId: string, status: DeliveryStatus) => {
    console.log('Update delivery status:', deliveryId, status);
  };

  const activeDeliveries = deliveries.filter((d) => d.status !== 'delivered');
  const completedDeliveries = deliveries.filter((d) => d.status === 'delivered');

  const getStatusColor = (status: DeliveryStatus) => {
    switch (status) {
      case 'assigned':
        return 'bg-blue-100 text-blue-700';
      case 'picked_up':
        return 'bg-orange-100 text-orange-700';
      case 'in_transit':
        return 'bg-purple-100 text-purple-700';
      case 'delivered':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: DeliveryStatus) => {
    const labels: Record<DeliveryStatus, string> = {
      idle: 'Disponible',
      assigned: 'Assignée',
      picked_up: 'Récupérée',
      in_transit: 'En livraison',
      delivered: 'Livrée',
      failed: 'Échec',
    };
    return labels[status];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold mb-2">Tableau de bord Livreur</h1>
          <div className="flex gap-6 text-sm">
            <div>
              <span className="text-purple-200">Livraisons actives:</span>
              <span className="font-bold ml-2">{activeDeliveries.length}</span>
            </div>
            <div>
              <span className="text-purple-200">Complétées aujourd'hui:</span>
              <span className="font-bold ml-2">{completedDeliveries.length}</span>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Livraisons en cours</h2>
            {activeDeliveries.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">Aucune livraison en cours</p>
              </div>
            ) : (
              activeDeliveries.map((delivery) => (
                <div
                  key={delivery.id}
                  onClick={() => setSelectedDelivery(delivery)}
                  className={`bg-white rounded-xl shadow-sm border-2 p-4 cursor-pointer transition-all ${
                    selectedDelivery?.id === delivery.id
                      ? 'border-purple-500 ring-2 ring-purple-200'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {delivery.order.order_number}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {delivery.order.items.length} article
                        {delivery.order.items.length > 1 ? 's' : ''}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        delivery.status
                      )}`}
                    >
                      {getStatusLabel(delivery.status)}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-gray-900">{delivery.order.address.address_line1}</p>
                        <p className="text-gray-600">
                          {delivery.order.address.city} {delivery.order.address.postal_code}
                        </p>
                      </div>
                    </div>

                    {delivery.order.estimated_delivery_time && (
                      <div className="flex items-center gap-2 text-orange-600">
                        <Clock className="w-4 h-4" />
                        <span>
                          ETA:{' '}
                          {new Date(delivery.order.estimated_delivery_time).toLocaleTimeString(
                            'fr-FR',
                            {
                              hour: '2-digit',
                              minute: '2-digit',
                            }
                          )}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t flex gap-2">
                    {delivery.status === 'assigned' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateDeliveryStatus(delivery.id, 'picked_up');
                        }}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Récupérer
                      </button>
                    )}
                    {delivery.status === 'picked_up' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateDeliveryStatus(delivery.id, 'in_transit');
                        }}
                        className="flex-1 bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        En route
                      </button>
                    )}
                    {delivery.status === 'in_transit' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          updateDeliveryStatus(delivery.id, 'delivered');
                        }}
                        className="flex-1 bg-sky-600 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Marquer livrée
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            {selectedDelivery ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-6">
                  <h2 className="text-xl font-bold mb-1">Détails de la livraison</h2>
                  <p className="text-purple-100">{selectedDelivery.order.order_number}</p>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-gray-600" />
                      Adresse de livraison
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="font-medium text-gray-900">
                        {selectedDelivery.order.address.label || 'Adresse'}
                      </p>
                      <p className="text-sm text-gray-700 mt-1">
                        {selectedDelivery.order.address.address_line1}
                      </p>
                      {selectedDelivery.order.address.address_line2 && (
                        <p className="text-sm text-gray-700">
                          {selectedDelivery.order.address.address_line2}
                        </p>
                      )}
                      <p className="text-sm text-gray-700">
                        {selectedDelivery.order.address.city}{' '}
                        {selectedDelivery.order.address.postal_code}
                      </p>
                      {selectedDelivery.order.address.landmark && (
                        <p className="text-sm text-gray-600 mt-2">
                          <span className="font-medium">Repère:</span>{' '}
                          {selectedDelivery.order.address.landmark}
                        </p>
                      )}
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Navigation className="w-4 h-4" />
                        Navigation
                      </button>
                      <button className="flex-1 bg-sky-600 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Phone className="w-4 h-4" />
                        Appeler
                      </button>
                    </div>
                  </div>

                  {selectedDelivery.order.special_instructions && (
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Instructions spéciales
                      </h3>
                      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                        <p className="text-sm text-blue-900">
                          {selectedDelivery.order.special_instructions}
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Package className="w-5 h-5 text-gray-600" />
                      Articles à livrer
                    </h3>
                    <div className="space-y-3">
                      {selectedDelivery.order.items.map((item) => (
                        <div key={item.id} className="flex gap-3">
                          {item.image_url && (
                            <img
                              src={item.image_url}
                              alt={item.product_name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 text-sm">
                              {item.product_name}
                            </h4>
                            <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Montant à encaisser</h3>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Total:</span>
                        <span className="text-2xl font-bold text-green-700">
                          {selectedDelivery.order.total.toFixed(2)}€
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        Mode de paiement:{' '}
                        {selectedDelivery.order.payment_method === 'card'
                          ? 'Carte bancaire'
                          : selectedDelivery.order.payment_method === 'upi'
                          ? 'UPI'
                          : 'Paiement à la livraison'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">Sélectionnez une livraison</p>
              </div>
            )}
          </div>
        </div>

        {completedDeliveries.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Livraisons complétées</h2>
            <div className="space-y-3">
              {completedDeliveries.map((delivery) => (
                <div
                  key={delivery.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {delivery.order.order_number}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {delivery.order.address.address_line1}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4" />
                        Livrée
                      </span>
                      {delivery.delivered_at && (
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(delivery.delivered_at).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
