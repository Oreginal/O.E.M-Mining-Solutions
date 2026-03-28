import { ArrowRight, ShieldCheck, Truck, PackageCheck, Factory } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  const steps = [
    {
      icon: <PackageCheck className="w-8 h-8" />,
      title: "Customer Orders",
      desc: "Client submits procurement request for Nexpand blasting chemicals."
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "OEM Processes",
      desc: "We coordinate with our global manufacturing partners to fulfill the order."
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Supplier Delivers",
      desc: "Direct delivery from manufacturer to your mining site, managed by OEM."
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden industrial-grid pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-industrial-black/20 via-industrial-black/60 to-industrial-black z-10" />
        
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/mining-industrial/1920/1080?grayscale" 
            alt="Mining Industrial"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-metallic font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              O.E.M MINING SOLUTIONS PTY LTD
            </span>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8 max-w-4xl mx-auto leading-[0.9] text-metallic">
              Trusted Mining Chemical <span className="text-blue-metallic">Supply Partner</span>
            </h1>
            <p className="text-industrial-muted text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              Specialized procurement and supply chain management for the global mining industry. Connecting high-tier customers to premium chemical manufacturers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/product"
                className="w-full sm:w-auto bg-industrial-accent hover:bg-blue-700 text-industrial-silver font-bold py-4 px-10 uppercase tracking-widest transition-all flex items-center justify-center space-x-2 group"
              >
                <span>View Product</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/quote"
                className="w-full sm:w-auto border border-industrial-steel hover:bg-industrial-grey text-industrial-silver font-bold py-4 px-10 uppercase tracking-widest transition-all"
              >
                Request Quote
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-px h-12 bg-industrial-accent/50" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-industrial-grey relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-8 border-l-4 border-industrial-accent pl-6">
                Industrial Supply <br /> & Procurement Excellence
              </h2>
              <p className="text-industrial-muted text-lg leading-relaxed mb-8">
                OEM Mining Solution Pty Ltd serves as a critical link in the mining supply chain. We don't just supply chemicals; we manage the entire procurement lifecycle to ensure your operations never stop.
              </p>
              <div className="flex items-center space-x-4 text-industrial-accent font-bold uppercase tracking-widest text-sm">
                <ShieldCheck className="w-6 h-6" />
                <span>Verified Supplier Network</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-industrial-black border border-industrial-steel p-8 flex flex-col justify-end group hover:border-industrial-accent transition-colors">
                <span className="text-4xl font-bold text-industrial-accent mb-2">15+</span>
                <span className="text-xs uppercase tracking-widest text-industrial-muted">Global Partners</span>
              </div>
              <div className="aspect-square bg-industrial-black border border-industrial-steel p-8 flex flex-col justify-end group hover:border-industrial-accent transition-colors">
                <span className="text-4xl font-bold text-industrial-accent mb-2">100%</span>
                <span className="text-xs uppercase tracking-widest text-industrial-muted">Compliance Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-industrial-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold tracking-[0.4em] text-industrial-accent uppercase mb-4">The Workflow</h2>
            <h3 className="text-3xl font-bold">How the process works</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-8 bg-industrial-grey border border-industrial-steel group hover:border-industrial-accent transition-all">
                <div className="text-industrial-accent mb-6 group-hover:scale-110 transition-transform duration-500">
                  {step.icon}
                </div>
                <h4 className="text-lg font-bold uppercase tracking-tight mb-4">{step.title}</h4>
                <p className="text-industrial-muted text-sm leading-relaxed">
                  {step.desc}
                </p>
                <div className="absolute -top-4 -right-4 text-6xl font-black text-industrial-black/50 select-none">
                  0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-industrial-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-industrial-silver">
            <h2 className="text-3xl font-bold mb-4 uppercase">Ready to optimize your supply?</h2>
            <p className="text-industrial-silver/80 font-medium">Get in touch for bulk procurement and specialized logistics.</p>
          </div>
          <Link
            to="/quote"
            className="bg-industrial-silver text-industrial-accent hover:bg-industrial-black hover:text-industrial-silver font-bold py-4 px-12 uppercase tracking-widest transition-all"
          >
            Request Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
