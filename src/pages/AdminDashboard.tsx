import {
  TrendingUp,
  Package,
  Users,
  ShoppingBag,
  Clock,
  AlertTriangle,
  DollarSign,
  Truck,
  LayoutDashboard,
  ListOrdered,
  Tag,
} from 'lucide-react';
import { useState } from 'react';
import { mockDashboardStats, mockOrders, mockProducts } from '../data/mockData';
import type { Order } from '../types';
import { AdminProductManagement } from './AdminProductManagement';
import { AdminOrderManagement } from './AdminOrderManagement';
import { AdminPromotions } from './AdminPromotions';

type AdminView = 'dashboard' | 'products' | 'orders' | 'promotions';

export function AdminDashboard() {
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');
  const [stats] = useState(mockDashboardStats);
  const [recentOrders] = useState(mockOrders);

  const lowStockProducts = mockProducts.filter(
    (p) => p.stock_quantity !== undefined && p.stock_quantity < 20
  );

  const getOrderStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'confirmed':
        return 'bg-blue-100 text-blue-700';
      case 'preparing':
        return 'bg-purple-100 text-purple-700';
      case 'in_transit':
        return 'bg-indigo-100 text-indigo-700';
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getOrderStatusLabel = (status: Order['status']) => {
    const labels: Record<Order['status'], string> = {
      pending: 'En attente',
      confirmed: 'Confirmée',
      preparing: 'Préparation',
      ready: 'Prête',
      assigned: 'Assignée',
      picked_up: 'Récupérée',
      in_transit: 'En livraison',
      delivered: 'Livrée',
      cancelled: 'Annulée',
      refunded: 'Remboursée',
    };
    return labels[status];
  };

  const navItems = [
    { id: 'dashboard' as AdminView, label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'products' as AdminView, label: 'Produits', icon: Package },
    { id: 'orders' as AdminView, label: 'Commandes', icon: ListOrdered },
    { id: 'promotions' as AdminView, label: 'Promotions', icon: Tag },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold mb-2">Tableau de bord Administrateur</h1>
          <p className="text-blue-100">Vue d'ensemble de la plateforme</p>
        </div>
      </div>

      <div className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium transition-colors ${
                    currentView === item.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'products' && <AdminProductManagement />}
        {currentView === 'orders' && <AdminOrderManagement />}
        {currentView === 'promotions' && <AdminPromotions />}
        {currentView === 'dashboard' && (
          <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-blue-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.total_orders}</h3>
            <p className="text-sm text-gray-600">Commandes totales</p>
            <div className="mt-3 text-xs text-green-600 font-medium">
              {stats.active_orders} en cours
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {stats.total_revenue.toLocaleString('fr-FR')}€
            </h3>
            <p className="text-sm text-gray-600">Revenus totaux</p>
            <div className="mt-3 text-xs text-gray-500">Ce mois</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.customer_count}</h3>
            <p className="text-sm text-gray-600">Clients actifs</p>
            <div className="mt-3 text-xs text-gray-500">
              {stats.active_delivery_personnel} livreurs actifs
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {stats.average_delivery_time}
              <span className="text-lg text-gray-600"> min</span>
            </h3>
            <p className="text-sm text-gray-600">Temps de livraison moyen</p>
            <div className="mt-3 text-xs text-green-600 font-medium">-2 min vs hier</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b">
                <h2 className="text-lg font-bold text-gray-900">Commandes récentes</h2>
              </div>
              <div className="divide-y">
                {recentOrders.map((order) => (
                  <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{order.order_number}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {order.items.length} article{order.items.length > 1 ? 's' : ''} •{' '}
                          {order.total.toFixed(2)}€
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getOrderStatusColor(
                          order.status
                        )}`}
                      >
                        {getOrderStatusLabel(order.status)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        Client #{order.user_id.slice(0, 8)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {new Date(order.created_at).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b">
                <h2 className="text-lg font-bold text-gray-900">Produits populaires</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockProducts.slice(0, 5).map((product, index) => (
                    <div key={product.id} className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      {product.images && product.images[0] && (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 text-sm truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-600">{product.brand}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{product.price.toFixed(2)}€</p>
                        <p className="text-xs text-gray-600">
                          {product.stock_quantity || 0} en stock
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <h2 className="text-lg font-bold text-gray-900">Alertes stock</h2>
                </div>
              </div>
              <div className="p-6">
                {lowStockProducts.length === 0 ? (
                  <p className="text-sm text-gray-600 text-center py-4">Aucune alerte</p>
                ) : (
                  <div className="space-y-4">
                    {lowStockProducts.map((product) => (
                      <div
                        key={product.id}
                        className="bg-orange-50 rounded-lg p-4 border border-orange-200"
                      >
                        <div className="flex gap-3">
                          {product.images && product.images[0] && (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 text-sm truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-gray-600 mt-1">
                              {product.weight_volume}
                            </p>
                            <p className="text-xs text-orange-700 font-semibold mt-1">
                              Seulement {product.stock_quantity} restants
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-gray-900">Livreurs actifs</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {['Marc Leblanc', 'Sophie Martin', 'Thomas Dubois'].map((name, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{name}</p>
                          <p className="text-xs text-gray-600">En livraison</p>
                        </div>
                      </div>
                      <div className="w-2 h-2 bg-sky-600 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-purple-600" />
                  <h2 className="text-lg font-bold text-gray-900">Performance</h2>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Taux de livraison à temps</span>
                    <span className="font-semibold text-gray-900">94%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-sky-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Taux de satisfaction</span>
                    <span className="font-semibold text-gray-900">96%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Disponibilité produits</span>
                    <span className="font-semibold text-gray-900">89%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full"
                      style={{ width: '89%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </>
        )}
      </main>
    </div>
  );
}
