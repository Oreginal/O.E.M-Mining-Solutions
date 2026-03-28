import React from 'react';
import { ShieldAlert, Download, CheckCircle2, ShoppingCart, Info, Factory } from 'lucide-react';
import { MOCK_PRODUCT } from '../lib/shopify';
import { motion } from 'motion/react';

export default function ProductPage({ onAddToCart }: { onAddToCart: (item: any) => void }) {
  const [quantity, setQuantity] = React.useState(1);
  const product = MOCK_PRODUCT;

  const handleAddToCart = () => {
    onAddToCart({
      id: product.variants[0].id,
      title: product.title,
      variantTitle: product.variants[0].title,
      price: product.variants[0].price.amount,
      quantity: quantity,
      image: product.images[0].src
    });
  };

  const benefits = [
    "High detonation velocity for hard rock mining",
    "Excellent water resistance for wet conditions",
    "Minimal toxic fumes post-detonation",
    "Stable storage life in industrial environments"
  ];

  const useCases = [
    "Surface mining operations",
    "Underground tunneling and development",
    "Quarrying and construction blasting",
    "Specialized seismic exploration"
  ];

  return (
    <div className="pt-32 pb-24 bg-industrial-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-square bg-industrial-grey border border-industrial-steel overflow-hidden relative group">
              <img
                src={product.images[0].src}
                alt={product.title}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-industrial-accent text-industrial-silver text-[10px] font-bold px-3 py-1 uppercase tracking-[0.2em]">
                Industrial Grade
              </div>
            </div>
            
            {/* SDS Download Placeholder */}
            <div className="p-6 bg-industrial-grey border border-industrial-steel flex items-center justify-between group hover:border-industrial-accent transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <Download className="w-6 h-6 text-industrial-accent" />
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-tight">Safety Data Sheet (SDS)</h4>
                  <p className="text-xs text-industrial-muted uppercase mt-1">PDF Document • 1.2 MB</p>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted group-hover:text-industrial-accent">Download</span>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <span className="text-blue-metallic font-bold uppercase tracking-widest text-xs mb-2 block">Blasting Chemical</span>
              <h1 className="text-5xl font-bold tracking-tighter mb-4 text-metallic">{product.title}</h1>
              <p className="text-industrial-muted text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="mb-10 p-6 bg-industrial-grey border-l-4 border-industrial-accent">
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-mono font-bold text-industrial-silver">R {product.variants[0].price.amount}</span>
                <span className="text-xs text-industrial-muted uppercase tracking-widest">Per Unit / Bulk</span>
              </div>
            </div>

            {/* Purchase Controls */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center space-x-6">
                <div className="flex items-center border border-industrial-steel bg-industrial-grey h-14">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-6 hover:text-industrial-accent transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-mono font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-6 hover:text-industrial-accent transition-colors"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-14 bg-industrial-accent hover:bg-blue-700 text-industrial-silver font-bold uppercase tracking-widest flex items-center justify-center space-x-3 transition-all"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
              <p className="text-[10px] text-industrial-muted uppercase tracking-[0.2em] text-center">
                Secure checkout via Shopify Storefront
              </p>
            </div>

            {/* Technical Specs Tabs (Simplified) */}
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center space-x-2 text-metallic">
                  <CheckCircle2 className="w-4 h-4 text-industrial-accent" />
                  <span>Key Benefits</span>
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {benefits.map((b, i) => (
                    <li key={i} className="text-xs text-industrial-muted flex items-start space-x-2">
                      <span className="text-industrial-accent mt-0.5">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center space-x-2 text-metallic">
                  <Factory className="w-4 h-4 text-industrial-accent" />
                  <span>Mining Use Cases</span>
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {useCases.map((u, i) => (
                    <li key={i} className="text-xs text-industrial-muted flex items-start space-x-2">
                      <span className="text-industrial-accent mt-0.5">•</span>
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compliance Section */}
        <div className="mt-24 p-10 bg-industrial-grey border border-industrial-steel relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ShieldAlert className="w-32 h-32" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center space-x-3 mb-4 text-industrial-accent">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="text-lg font-bold uppercase tracking-widest">Safety and Compliance Notice</h3>
            </div>
            <p className="text-industrial-muted text-sm leading-relaxed mb-6">
              All products are supplied in accordance with safety and regulatory requirements. Safety Data Sheets are available on request. Blasting chemicals must be handled by certified professionals only. O.E.M Mining Solutions Pty Ltd acts as a procurement intermediary and does not manufacture the chemical components.
            </p>
            <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-industrial-muted">
              <Info className="w-4 h-4" />
              <span>Regulatory Standard: ISO 9001:2015 Compliant Supply Chain</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
