import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-industrial-grey border-t border-industrial-steel py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="font-black text-xl tracking-tighter leading-none text-metallic">
                O.E.M
              </span>
              <span className="font-bold text-[8px] tracking-[0.2em] uppercase leading-none mt-1 text-blue-metallic">
                MINING SOLUTIONS
              </span>
            </div>
            <p className="text-industrial-muted text-sm leading-relaxed">
              Trusted mining chemical supply partner connecting customers to global industrial suppliers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase mb-6">Navigation</h3>
            <ul className="space-y-4">
              {['Home', 'Nexpand', 'About', 'Contact', 'Request Quote'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-industrial-muted text-sm hover:text-industrial-accent transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-sm font-bold tracking-widest uppercase mb-6">Contact Details</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-industrial-accent shrink-0" />
                <span className="text-industrial-muted text-sm">
                  Industrial Park, Sector 4, Mining District, South Africa
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-industrial-accent shrink-0" />
                <span className="text-industrial-muted text-sm">+27 (0) 11 555 0123</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-industrial-accent shrink-0" />
                <span className="text-industrial-muted text-sm">info@oemmining.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-industrial-steel flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-industrial-muted text-xs">
            © {new Date().getFullYear()} O.E.M Mining Solutions Pty Ltd. All rights reserved.
          </p>
          <p className="text-industrial-muted text-[10px] uppercase tracking-widest">
            Industrial Supply & Procurement Specialist
          </p>
        </div>
      </div>
    </footer>
  );
}
