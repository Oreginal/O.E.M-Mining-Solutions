import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProductPage from './pages/Product';
import About from './pages/About';
import Contact from './pages/Contact';
import Quote from './pages/Quote';

export default function App() {
  const [cartItems, setCartItems] = React.useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  const handleAddToCart = (item: any) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    // In a real app, you would use shopifyClient.checkout.create() 
    // and redirect to the checkoutUrl.
    alert('Redirecting to Shopify Checkout...');
    console.log('Checkout items:', cartItems);
  };

  return (
    <Router>
      <Layout 
        cartItems={cartItems} 
        isCartOpen={isCartOpen} 
        onCartOpen={() => setIsCartOpen(true)}
        onCartClose={() => setIsCartOpen(false)}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCheckout}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<ProductPage onAddToCart={handleAddToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/quote" element={<Quote />} />
        </Routes>
      </Layout>
    </Router>
  );
}
