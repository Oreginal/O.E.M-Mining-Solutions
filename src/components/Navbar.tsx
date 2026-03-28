import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar({ cartCount, onCartOpen }: { cartCount: number, onCartOpen: () => void }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Nexpand', path: '/product' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Request Quote', path: '/quote' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-industrial-black/90 backdrop-blur-md border-b border-industrial-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex flex-col">
              <span className="font-black text-2xl tracking-tighter leading-none text-metallic">
                O.E.M
              </span>
              <span className="font-bold text-[10px] tracking-[0.2em] uppercase leading-none mt-1 text-blue-metallic">
                MINING SOLUTIONS
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium tracking-widest uppercase transition-colors hover:text-industrial-accent",
                  location.pathname === link.path ? "text-industrial-accent" : "text-industrial-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={onCartOpen}
              className="relative p-2 text-industrial-muted hover:text-industrial-accent transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-industrial-accent text-industrial-silver text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={onCartOpen}
              className="relative p-2 text-industrial-muted hover:text-industrial-accent transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-industrial-accent text-industrial-silver text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-industrial-muted hover:text-industrial-accent transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-industrial-grey border-b border-industrial-steel">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-4 text-base font-medium tracking-widest uppercase",
                  location.pathname === link.path ? "text-industrial-accent" : "text-industrial-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
