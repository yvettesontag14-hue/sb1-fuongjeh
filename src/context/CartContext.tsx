import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Cart, CartItem, Product } from '../types';

interface CartContextType {
  cart: Cart | null;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);

  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    } else {
      const newCart: Cart = {
        id: 'cart-1',
        user_id: '1',
        items: [],
        subtotal: 0,
      };
      setCart(newCart);
    }
  }, []);

  useEffect(() => {
    if (cart) {
      const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const updatedCart = { ...cart, subtotal };
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
  }, [cart]);

  const addToCart = (product: Product, quantity: number = 1) => {
    if (!cart) return;

    const existingItem = cart.items.find(item => item.product.id === product.id);

    if (existingItem) {
      const updatedItems = cart.items.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
      setCart({ ...cart, items: updatedItems });
    } else {
      const newItem: CartItem = {
        id: `item-${Date.now()}`,
        product,
        quantity,
        price: product.price,
      };
      setCart({ ...cart, items: [...cart.items, newItem] });
    }
  };

  const removeFromCart = (productId: string) => {
    if (!cart) return;
    const updatedItems = cart.items.filter(item => item.product.id !== productId);
    setCart({ ...cart, items: updatedItems });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (!cart) return;

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const updatedItems = cart.items.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    setCart({ ...cart, items: updatedItems });
  };

  const clearCart = () => {
    if (!cart) return;
    setCart({ ...cart, items: [] });
  };

  const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
