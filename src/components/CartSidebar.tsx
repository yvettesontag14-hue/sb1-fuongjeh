import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartSidebar({ isOpen, onClose, onCheckout }: CartSidebarProps) {
  const { cart, updateQuantity, removeFromCart } = useCart();

  if (!isOpen) return null;

  const deliveryFee = cart && cart.subtotal > 0 ? 1.99 : 0;
  const tax = cart ? cart.subtotal * 0.055 : 0;
  const total = cart ? cart.subtotal + deliveryFee + tax : 0;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold text-gray-900">Panier</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!cart || cart.items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Panier vide</h3>
            <p className="text-sm text-gray-600 text-center">
              Ajoutez des produits pour commencer vos achats
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 bg-gray-50 rounded-lg p-3 border border-gray-200"
                  >
                    {item.product.images && item.product.images[0] && (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-gray-900 mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-2">
                        {item.product.weight_volume}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">
                          {(item.price * item.quantity).toFixed(2)}€
                        </span>
                        <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-300 p-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="text-gray-700 hover:bg-gray-100 p-1 rounded transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-bold text-sm min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="text-gray-700 hover:bg-gray-100 p-1 rounded transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t p-4 space-y-3 bg-gray-50">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-700">
                  <span>Sous-total</span>
                  <span>{cart.subtotal.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Frais de livraison</span>
                  <span>{deliveryFee.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>TVA</span>
                  <span>{tax.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>{total.toFixed(2)}€</span>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-sky-600 hover:bg-green-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm hover:shadow"
              >
                Commander
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-xs text-gray-600 text-center">
                Livraison estimée: 10-20 minutes
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}
