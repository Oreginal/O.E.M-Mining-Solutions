import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Cart from './Cart';

interface LayoutProps {
  children: React.ReactNode;
  cartItems: any[];
  isCartOpen: boolean;
  onCartOpen: () => void;
  onCartClose: () => void;
  onRemoveFromCart: (id: string) => void;
  onCheckout: () => void;
}

export default function Layout({ 
  children, 
  cartItems, 
  isCartOpen, 
  onCartOpen, 
  onCartClose, 
  onRemoveFromCart, 
  onCheckout 
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-industrial-black">
      <Navbar cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} onCartOpen={onCartOpen} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <Cart 
        isOpen={isCartOpen} 
        onClose={onCartClose} 
        items={cartItems} 
        onRemove={onRemoveFromCart} 
        onCheckout={onCheckout} 
      />
    </div>
  );
}
