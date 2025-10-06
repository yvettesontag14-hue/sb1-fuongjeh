import { Plus, CreditCard as Edit, Trash2, Tag, Calendar } from 'lucide-react';
import { useState } from 'react';
import type { Promotion } from '../types';

const mockPromotions: Promotion[] = [
  {
    id: '1',
    code: 'WELCOME10',
    title: 'Bienvenue',
    description: '10% de réduction sur la première commande',
    discount_type: 'percentage',
    discount_value: 10,
    min_order_value: 20,
    max_discount: 5,
    valid_from: new Date('2025-01-01').toISOString(),
    valid_until: new Date('2025-12-31').toISOString(),
    usage_limit: 1000,
    usage_count: 234,
    is_active: true,
  },
  {
    id: '2',
    code: 'SUMMER25',
    title: 'Été 2025',
    description: '25% de réduction sur les fruits et légumes',
    discount_type: 'percentage',
    discount_value: 25,
    min_order_value: 15,
    valid_from: new Date('2025-06-01').toISOString(),
    valid_until: new Date('2025-08-31').toISOString(),
    usage_limit: 500,
    usage_count: 89,
    is_active: true,
    applicable_categories: ['2'],
  },
  {
    id: '3',
    code: 'FRAIS5',
    title: 'Produits frais',
    description: '5€ de réduction sur les produits laitiers',
    discount_type: 'fixed',
    discount_value: 5,
    min_order_value: 25,
    valid_from: new Date('2025-01-01').toISOString(),
    valid_until: new Date('2025-12-31').toISOString(),
    usage_count: 456,
    is_active: true,
    applicable_categories: ['1'],
  },
];

export function AdminPromotions() {
  const [promotions] = useState<Promotion[]>(mockPromotions);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Promotions & Codes promo</h1>
          <p className="text-gray-600 mt-1">{promotions.length} promotions actives</p>
        </div>
        <button className="flex items-center gap-2 bg-sky-600 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm hover:shadow">
          <Plus className="w-5 h-5" />
          Nouvelle promotion
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
          >
            <div
              className={`p-4 ${
                promo.is_active
                  ? 'bg-gradient-to-r from-sky-600 to-yellow-500'
                  : 'bg-gray-400'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Tag className="w-5 h-5 text-white" />
                  <span className="font-mono font-bold text-white text-lg">{promo.code}</span>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    promo.is_active
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-600 text-gray-200'
                  }`}
                >
                  {promo.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <h3 className="text-white font-semibold">{promo.title}</h3>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-sm text-gray-700">{promo.description}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Réduction:</span>
                  <span className="font-semibold text-gray-900">
                    {promo.discount_type === 'percentage'
                      ? `${promo.discount_value}%`
                      : `${promo.discount_value}€`}
                  </span>
                </div>
                {promo.min_order_value && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Minimum:</span>
                    <span className="font-semibold text-gray-900">
                      {promo.min_order_value}€
                    </span>
                  </div>
                )}
                {promo.max_discount && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Réduction max:</span>
                    <span className="font-semibold text-gray-900">{promo.max_discount}€</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(promo.valid_from).toLocaleDateString('fr-FR')} -{' '}
                    {new Date(promo.valid_until).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                {promo.usage_limit && (
                  <div className="text-xs text-gray-600">
                    <span className="font-semibold">{promo.usage_count}</span> /{' '}
                    {promo.usage_limit} utilisations
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                      <div
                        className="bg-sky-600 h-1.5 rounded-full"
                        style={{
                          width: `${Math.min(
                            (promo.usage_count / promo.usage_limit) * 100,
                            100
                          )}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-3 border-t">
                <button className="flex-1 flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 rounded-lg text-sm font-medium transition-colors">
                  <Edit className="w-4 h-4" />
                  Modifier
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg text-sm font-medium transition-colors">
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
