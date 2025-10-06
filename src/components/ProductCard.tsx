import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);
  const { addToCart, updateQuantity, cart } = useCart();

  const cartItem = cart?.items.find(item => item.product.id === product.id);
  const currentQuantity = cartItem?.quantity || 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentQuantity === 0) {
      addToCart(product, 1);
      setQuantity(1);
    } else {
      updateQuantity(product.id, currentQuantity + 1);
      setQuantity(currentQuantity + 1);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentQuantity > 0) {
      updateQuantity(product.id, currentQuantity - 1);
      setQuantity(Math.max(0, currentQuantity - 1));
    }
  };

  const discount = product.mrp
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden group cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product.images && product.images.length > 0 && (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        {discount > 0 && (
          <div className="absolute top-2 left-2 bg-sky-600 text-white px-2 py-1 rounded-md text-xs font-bold">
            -{discount}%
          </div>
        )}
        {product.requires_refrigeration && (
          <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded-md text-xs font-medium">
            Frais
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2">
          {product.brand && (
            <p className="text-xs text-gray-500 font-medium mb-1">{product.brand}</p>
          )}
          <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm mb-1">
            {product.name}
          </h3>
          <p className="text-xs text-gray-600">{product.weight_volume}</p>
        </div>

        {product.stock_quantity !== undefined && product.stock_quantity < 20 && (
          <p className="text-xs text-orange-600 font-medium mb-2">
            Plus que {product.stock_quantity} en stock
          </p>
        )}

        <div className="flex items-center justify-between mt-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-gray-900">
                {product.price.toFixed(2)}€
              </span>
              {product.mrp && product.mrp > product.price && (
                <span className="text-xs text-gray-400 line-through">
                  {product.mrp.toFixed(2)}€
                </span>
              )}
            </div>
          </div>

          {currentQuantity === 0 ? (
            <button
              onClick={handleAdd}
              className="bg-sky-600 hover:bg-green-600 text-white p-2 rounded-lg transition-colors shadow-sm hover:shadow"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-sky-600 rounded-lg p-1">
              <button
                onClick={handleRemove}
                className="text-white hover:bg-green-600 p-1 rounded transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-white font-bold min-w-[24px] text-center">
                {currentQuantity}
              </span>
              <button
                onClick={handleAdd}
                className="text-white hover:bg-green-600 p-1 rounded transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
