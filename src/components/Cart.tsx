import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface CartItem {
  id: string;
  title: string;
  variantTitle: string;
  price: string;
  quantity: number;
  image: string;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export default function Cart({ isOpen, onClose, items, onRemove, onCheckout }: CartProps) {
  const total = items.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-industrial-grey border-l border-industrial-steel z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-industrial-steel flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-6 h-6 text-industrial-accent" />
                <h2 className="text-lg font-bold tracking-widest uppercase">Procurement Cart</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-industrial-muted hover:text-industrial-silver transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-industrial-black rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-industrial-muted" />
                  </div>
                  <p className="text-industrial-muted uppercase tracking-widest text-sm">Your cart is empty</p>
                  <button
                    onClick={onClose}
                    className="text-industrial-accent text-xs font-bold uppercase tracking-widest hover:underline"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex space-x-4 group">
                    <div className="w-20 h-20 bg-industrial-black border border-industrial-steel overflow-hidden shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-tight">{item.title}</h3>
                        <p className="text-xs text-industrial-muted uppercase mt-1">{item.variantTitle}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-mono text-industrial-accent">
                          {item.quantity} × R {item.price}
                        </span>
                        <button
                          onClick={() => onRemove(item.id)}
                          className="text-industrial-muted hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-industrial-steel bg-industrial-black/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm text-industrial-muted uppercase tracking-widest">Subtotal</span>
                  <span className="text-xl font-mono text-industrial-silver">R {total.toLocaleString()}</span>
                </div>
                <button
                  onClick={onCheckout}
                  className="w-full bg-industrial-accent hover:bg-blue-700 text-industrial-silver font-bold py-4 uppercase tracking-widest flex items-center justify-center space-x-2 transition-all group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[10px] text-industrial-muted text-center mt-4 uppercase tracking-widest">
                  Checkout handled securely by Shopify
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
