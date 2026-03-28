import { ShieldCheck, Globe, Users, Briefcase } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Integrity",
      desc: "We maintain the highest standards of transparency in procurement."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Reach",
      desc: "Connecting local mining operations to international manufacturing hubs."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Partnership",
      desc: "We view our clients as long-term partners in industrial growth."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Expertise",
      desc: "Deep technical knowledge of mining chemical applications."
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-industrial-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-20">
          <span className="text-blue-metallic font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Identity</span>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 text-metallic">O.E.M MINING <br /> <span className="text-blue-metallic">SOLUTIONS</span></h1>
          <div className="h-1 w-24 bg-industrial-accent" />
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-32">
          <div className="space-y-8">
            <p className="text-xl text-industrial-silver font-medium leading-relaxed">
              Founded on the principles of industrial efficiency, O.E.M Mining Solutions Pty Ltd is a premier procurement specialist serving the Southern African mining sector.
            </p>
            <p className="text-industrial-muted leading-relaxed">
              Our business model is built on the foundation of strategic middleman services. We bridge the gap between complex mining operations and global chemical manufacturers. By managing the procurement, logistics, and compliance hurdles, we allow our clients to focus on their core extraction and processing activities.
            </p>
            <p className="text-industrial-muted leading-relaxed">
              We specialize in the supply of Nexpand blasting chemicals, ensuring that high-performance products reach the most remote mining sites safely and on schedule.
            </p>
          </div>
          <div className="bg-industrial-grey border border-industrial-steel p-12 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-industrial-accent/5 -z-0" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-blue-metallic mb-8">The OEM Advantage</h3>
            <ul className="space-y-6">
              {[
                "Direct manufacturer relationships",
                "Specialized hazardous material logistics",
                "Bulk procurement cost-savings",
                "Full regulatory compliance management"
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-industrial-accent" />
                  <span className="text-sm font-bold uppercase tracking-tight">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div key={i} className="p-8 border border-industrial-steel bg-industrial-grey/50 hover:bg-industrial-grey transition-all group">
              <div className="text-industrial-accent mb-6 group-hover:scale-110 transition-transform">
                {v.icon}
              </div>
              <h4 className="text-lg font-bold uppercase tracking-tight mb-4">{v.title}</h4>
              <p className="text-industrial-muted text-sm leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
