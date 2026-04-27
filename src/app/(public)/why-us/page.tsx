"use client";

import Link from "next/link";
import { ShieldCheck, Globe, Zap, Leaf, CheckCircle2, ArrowRight } from "lucide-react";

export default function WhyUsPage() {
  const advantages = [
    {
      icon: <Globe size={32} strokeWidth={1.5} />,
      title: "Global Network",
      description: "Access to a vast, vetted network of top-tier manufacturing facilities across Bangladesh, India, and beyond, ensuring competitive pricing and scale."
    },
    {
      icon: <ShieldCheck size={32} strokeWidth={1.5} />,
      title: "Uncompromising Quality",
      description: "Rigorous multi-stage AQL inspections. We guarantee that every garment leaving our partner facilities meets international retail standards."
    },
    {
      icon: <Zap size={32} strokeWidth={1.5} />,
      title: "Speed to Market",
      description: "Agile supply chain management and advanced 3D sampling reduce lead times, getting your collections to the storefront faster."
    },
    {
      icon: <Leaf size={32} strokeWidth={1.5} />,
      title: "Sustainable Focus",
      description: "Deep commitment to ESG principles. We prioritize certified eco-friendly fabrics, ethical labor practices, and reduced carbon footprints."
    }
  ];

  return (
    <div className="w-full bg-white font-sans min-h-screen selection:bg-amber-100">
      
      {/* ─── HERO SECTION ─── */}
      <div className="relative w-full h-[60vh] md:h-[70vh] bg-neutral-900 flex items-center overflow-hidden">
        {/* Background Image: Premium Menswear / Tailoring focus */}
        <img 
          src="https://images.unsplash.com/photo-1593030103066-0093718efeb9?auto=format&fit=crop&w=1600&q=80" 
          alt="Premium Tailoring" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        
        {/* 🔥 Alignment Fixed: max-w-[1500px] matching Navbar */}
        <div className="relative z-10 max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <p className="font-mono text-amber-500 text-sm tracking-[0.3em] uppercase mb-6 font-bold">
            The Moda Source Advantage
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold text-white leading-[1.1] tracking-tight max-w-4xl" style={{ fontFamily: "Georgia, serif" }}>
            Excellence in<br />Every Thread.
          </h1>
        </div>
      </div>

      {/* ─── INTRO SECTION ─── */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-medium text-neutral-800 tracking-tight mb-8" style={{ fontFamily: "Georgia, serif" }}>
              Why partner with us?
            </h2>
            <p className="font-mono text-sm md:text-base text-neutral-600 leading-relaxed mb-6">
              In a rapidly evolving fashion industry, you need more than just a supplier; you need a strategic partner. Moda Source bridges the gap between creative vision and manufacturing reality. 
            </p>
            <p className="font-mono text-sm md:text-base text-neutral-600 leading-relaxed">
              With decades of combined experience in apparel sourcing, we eliminate the complexities of overseas production. We manage the risks, oversee the quality, and streamline the logistics, allowing you to focus on what you do best: building your brand.
            </p>
            
            <ul className="mt-8 space-y-4">
              {["30+ Years of Industry Expertise", "100+ Audited Partner Factories", "End-to-End Supply Chain Solution"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-mono text-sm text-neutral-800">
                  <CheckCircle2 size={18} className="text-amber-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[500px] rounded-sm overflow-hidden shadow-xl">
             {/* Safe Image: Professional manufacturing / fabric checking */}
             <img 
               src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
               alt="Quality Control" 
             />
          </div>
        </div>
      </div>

      {/* ─── CORE ADVANTAGES GRID ─── */}
      <div className="bg-[#f8f8f8] py-24 border-t border-neutral-100">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-medium text-neutral-800 tracking-tight mb-6" style={{ fontFamily: "Georgia, serif" }}>
              Our Pillars of Strength
            </h2>
            <p className="font-mono text-sm text-neutral-500">
              The core principles that drive our operations and deliver unparalleled value to our global clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((adv, index) => (
              <div key={index} className="bg-white p-10 rounded-sm shadow-sm hover:shadow-md transition-shadow border border-neutral-100 group">
                <div className="w-14 h-14 bg-neutral-50 flex items-center justify-center rounded-full mb-8 text-neutral-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">
                  {adv.icon}
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">{adv.title}</h3>
                <p className="font-mono text-xs leading-relaxed text-neutral-500">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── CTA / BOTTOM BANNER ─── */}
      <div className="bg-neutral-900 py-24 text-center">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-medium text-white tracking-tight mb-8" style={{ fontFamily: "Georgia, serif" }}>
              Ready to elevate your supply chain?
            </h2>
            <p className="font-mono text-sm text-neutral-400 mb-10 leading-relaxed">
              Let's discuss how Moda Source can streamline your production, reduce costs, and improve the quality of your next collection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/contact" 
                className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                Get in Touch <ArrowRight size={18} />
              </Link>
              <Link 
                href="/services" 
                className="w-full sm:w-auto bg-transparent border border-neutral-700 hover:border-neutral-500 text-white px-10 py-4 rounded-sm font-medium transition-colors text-center"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}