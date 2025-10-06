import { useState, useEffect, useRef } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Login } from './pages/Login';
import { CustomerHome } from './pages/CustomerHome';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { OrderTracking } from './pages/OrderTracking';
import { DeliveryDashboard } from './pages/DeliveryDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import type { Order, PaymentMethod, Product } from './types';
import { mockOrders } from './data/mockData';

type Page =
  | 'home'
  | 'product-detail'
  | 'checkout'
  | 'tracking'
  | 'delivery-dashboard'
  | 'admin-dashboard';

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const timerRefs = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    if (user) {
      if (user.role === 'customer') {
        setCurrentPage('home');
      } else if (user.role === 'delivery') {
        setCurrentPage('delivery-dashboard');
      } else if (user.role === 'admin' || user.role === 'operator') {
        setCurrentPage('admin-dashboard');
      }
    }
  }, [user]);

  useEffect(() => {
    return () => {
      timerRefs.current.forEach(timer => clearTimeout(timer));
      timerRefs.current = [];
    };
  }, []);

  if (!isAuthenticated || !user) {
    return <Login />;
  }

  const handleCheckout = () => {
    setCurrentPage('checkout');
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  const handleBackFromProduct = () => {
    setCurrentPage('home');
    setSelectedProduct(null);
  };

  const handlePlaceOrder = (paymentMethod: PaymentMethod) => {
    const newOrder: Order = {
      ...mockOrders[0],
      id: Date.now().toString(),
      order_number: `ORD-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
      status: 'confirmed',
      payment_method: paymentMethod,
      created_at: new Date().toISOString(),
      estimated_delivery_time: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    };

    setCurrentOrder(newOrder);
    setCurrentPage('tracking');

    const timer1 = setTimeout(() => {
      if (newOrder) {
        newOrder.status = 'preparing';
        setCurrentOrder({ ...newOrder });
      }
    }, 3000);
    timerRefs.current.push(timer1);

    const timer2 = setTimeout(() => {
      if (newOrder) {
        newOrder.status = 'in_transit';
        setCurrentOrder({ ...newOrder });
      }
    }, 8000);
    timerRefs.current.push(timer2);
  };

  const handleBackFromCheckout = () => {
    setCurrentPage('home');
  };

  const handleBackFromTracking = () => {
    setCurrentPage('home');
  };

  if (user.role === 'delivery') {
    return <DeliveryDashboard />;
  }

  if (user.role === 'admin' || user.role === 'operator') {
    return <AdminDashboard />;
  }

  return (
    <>
      {currentPage === 'home' && (
        <CustomerHome onCheckout={handleCheckout} onProductClick={handleProductClick} />
      )}
      {currentPage === 'product-detail' && selectedProduct && (
        <ProductDetail product={selectedProduct} onBack={handleBackFromProduct} />
      )}
      {currentPage === 'checkout' && (
        <Checkout onBack={handleBackFromCheckout} onPlaceOrder={handlePlaceOrder} />
      )}
      {currentPage === 'tracking' && currentOrder && (
        <OrderTracking order={currentOrder} onBack={handleBackFromTracking} />
      )}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
