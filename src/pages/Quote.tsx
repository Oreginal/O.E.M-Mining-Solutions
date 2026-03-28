import React from 'react';
import { ClipboardList, CheckCircle2, Factory, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Quote() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-industrial-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <span className="text-blue-metallic font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Procurement Request</span>
          <h1 className="text-5xl font-bold tracking-tighter mb-8 text-metallic">Request a <br /> <span className="text-blue-metallic">Formal Quote</span></h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-12">
            <div className="p-8 bg-industrial-grey border border-industrial-steel">
              <h3 className="text-sm font-bold uppercase tracking-widest text-blue-metallic mb-6">Quote Process</h3>
              <ul className="space-y-8">
                <li className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-industrial-black border border-industrial-steel flex items-center justify-center text-xs font-bold shrink-0">1</div>
                  <div>
                    <h4 className="text-xs font-bold uppercase mb-1">Submission</h4>
                    <p className="text-[10px] text-industrial-muted leading-relaxed uppercase">Provide your requirements and delivery site details.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-industrial-black border border-industrial-steel flex items-center justify-center text-xs font-bold shrink-0">2</div>
                  <div>
                    <h4 className="text-xs font-bold uppercase mb-1">Review</h4>
                    <p className="text-[10px] text-industrial-muted leading-relaxed uppercase">Our team verifies supplier availability and logistics costs.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-industrial-black border border-industrial-steel flex items-center justify-center text-xs font-bold shrink-0">3</div>
                  <div>
                    <h4 className="text-xs font-bold uppercase mb-1">Formal Quote</h4>
                    <p className="text-[10px] text-industrial-muted leading-relaxed uppercase">Receive a comprehensive quote including all compliance fees.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-industrial-muted">
                <Factory className="w-5 h-5 text-industrial-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Manufacturer Direct Pricing</span>
              </div>
              <div className="flex items-center space-x-3 text-industrial-muted">
                <Truck className="w-5 h-5 text-industrial-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Specialized Site Delivery</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full bg-industrial-grey border border-industrial-steel p-12 flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 bg-industrial-accent/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-industrial-accent" />
                </div>
                <h2 className="text-2xl font-bold uppercase mb-4">Request Submitted</h2>
                <p className="text-industrial-muted max-w-md mx-auto mb-8">
                  Your formal quote request has been received. Our procurement department will generate a proposal and send it to your provided email address within 24-48 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-industrial-accent hover:bg-blue-700 text-industrial-silver font-bold py-4 px-12 uppercase tracking-widest transition-all"
                >
                  New Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-industrial-grey border border-industrial-steel p-8 md:p-12 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Company Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="Mining Corp Ltd"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Contact Person</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="jane@miningcorp.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Phone Number</label>
                    <input
                      required
                      type="tel"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="+27 11 000 0000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Quantity Required (Units)</label>
                    <input
                      required
                      type="number"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Delivery Location</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="Northern Cape Mine Site A"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Additional Notes / Specifications</label>
                  <textarea
                    rows={4}
                    className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm resize-none"
                    placeholder="Provide any specific delivery requirements or technical needs..."
                  />
                </div>

                <div className="flex items-center space-x-3 p-4 bg-industrial-black/30 border border-industrial-steel/50">
                  <ClipboardList className="w-5 h-5 text-industrial-accent" />
                  <p className="text-[10px] text-industrial-muted uppercase tracking-widest">
                    By submitting, you agree to our industrial procurement terms and conditions.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-industrial-accent hover:bg-blue-700 text-industrial-silver font-bold py-4 uppercase tracking-widest transition-all shadow-lg shadow-industrial-accent/20"
                >
                  Submit Quote Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
