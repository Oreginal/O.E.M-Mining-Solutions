import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-industrial-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <span className="text-blue-metallic font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Get in Touch</span>
          <h1 className="text-5xl font-bold tracking-tighter mb-8 text-metallic">Contact Our <br /> <span className="text-blue-metallic">Procurement Team</span></h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Info */}
          <div className="lg:col-span-1 space-y-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-industrial-accent shrink-0" />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Headquarters</h3>
                  <p className="text-industrial-muted text-sm leading-relaxed">
                    Industrial Park, Sector 4, <br />
                    Mining District, Johannesburg, <br />
                    South Africa
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-industrial-accent shrink-0" />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Phone</h3>
                  <p className="text-industrial-muted text-sm">+27 (0) 11 555 0123</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-industrial-accent shrink-0" />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Email</h3>
                  <p className="text-industrial-muted text-sm">info@oemmining.co.za</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-industrial-accent shrink-0" />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Business Hours</h3>
                  <p className="text-industrial-muted text-sm">Mon - Fri: 08:00 - 17:00</p>
                  <p className="text-industrial-muted text-sm">Sat - Sun: Closed</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-industrial-grey border border-industrial-steel">
              <p className="text-xs text-industrial-muted leading-relaxed uppercase tracking-widest">
                Direct procurement inquiries are handled within 24 business hours.
              </p>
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
                  <Send className="w-10 h-10 text-industrial-accent" />
                </div>
                <h2 className="text-2xl font-bold uppercase mb-4">Message Received</h2>
                <p className="text-industrial-muted max-w-md mx-auto mb-8">
                  Thank you for contacting O.E.M Mining Solutions. A procurement specialist will review your message and contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-industrial-accent text-sm font-bold uppercase tracking-widest hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-industrial-grey border border-industrial-steel p-8 md:p-12 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Subject</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm"
                    placeholder="Inquiry regarding Nexpand supply"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-industrial-muted">Message</label>
                  <textarea
                    required
                    rows={6}
                    className="w-full bg-industrial-black border border-industrial-steel p-4 focus:border-industrial-accent outline-none transition-colors font-mono text-sm resize-none"
                    placeholder="Please provide details about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-industrial-accent hover:bg-blue-700 text-industrial-silver font-bold py-4 uppercase tracking-widest transition-all"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
