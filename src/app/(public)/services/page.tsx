"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ServicesPage() {
  const serviceItems = [
    { 
      id: 1, 
      title: "Design / 3D Design", 
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=60",
      description: "Transform concepts into reality with our cutting-edge 3D modeling and virtual prototyping services. We bring your vision to life before a single thread is cut."
    },
    { 
      id: 2, 
      title: "Product Development", 
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=60",
      description: "From sketch to final sample, we engineer garments with precision, ensuring perfect fit, functionality, and cost-effectiveness for mass production."
    },
    { 
      id: 3, 
      title: "Multi-country Sourcing", 
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=60",
      description: "Leverage our global network to source premium fabrics, trims, and manufacturing partners at competitive prices without compromising on quality."
    },
    { 
      id: 4, 
      title: "Fabric Sustainability", 
      image: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&w=600&q=60",
      description: "We prioritize eco-friendly materials and sustainable dyeing processes to reduce environmental impact and meet modern ESG standards."
    },
    { 
      id: 5, 
      title: "Quality Assurance", 
      image: "",
      description: "Rigorous multi-point inspections from raw material to final packed goods guarantee that every piece meets international quality standards."
    }, 
    { 
      id: 6, 
      title: "Compliance", 
      image: "",
      description: "We ensure all partner factories strictly adhere to global ethical, social, and safety regulations, protecting your brand's reputation."
    }, 
    { 
      id: 7, 
      title: "Logistics", 
      image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=600&q=60",
      description: "Seamless end-to-end supply chain management, handling customs and freight forwarding to ensure your products arrive on time, every time."
    },
  ];

  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full bg-white font-sans min-h-screen selection:bg-amber-100">
      
      {/* 1. Hero Section */}
      <div className="relative w-full h-[60vh] md:h-[75vh] bg-neutral-900 flex flex-col justify-center items-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=1600&q=70" 
          alt="Designing for the future" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4 mt-12">
          {/* 🔥 Font size bumped to 80px on large screens */}
          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold text-white tracking-tight mb-6 drop-shadow-md">
            Designing for the future
          </h1>
          {/* 🔥 Tracking and text size adjusted */}
          <p className="text-white text-sm md:text-lg font-mono tracking-[0.25em] uppercase opacity-90">
            Bolder, brighter, together.
          </p>
        </div>
      </div>

      {/* 2. Services Grid Section */}
      {/* 🔥 Alignment Fixed: max-w-[1500px] matching Navbar */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {serviceItems.map((item) => (
            <div key={item.id} className="flex flex-col group">
              
              <div className="w-full aspect-[2/1] mb-6 overflow-hidden bg-white shadow-sm border border-neutral-100 rounded-sm">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-neutral-50 flex items-center justify-center text-neutral-300 font-mono text-xs uppercase tracking-widest">
                    Moda Source
                  </div>
                )}
              </div>

              <div 
                className="border-b border-neutral-300 pb-5 cursor-pointer select-none"
                onClick={() => toggleExpand(item.id)}
              >
                <div className="flex items-center justify-between group-hover:text-amber-600 transition-colors">
                  {/* 🔥 Font bumped to text-xl/text-2xl for better visibility */}
                  <h3 className="text-xl md:text-2xl text-neutral-800 font-medium flex items-center gap-3 group-hover:text-amber-600 transition-colors">
                    <ChevronDown 
                      size={22} 
                      className={`text-neutral-400 group-hover:text-amber-600 transition-transform duration-300 ${
                        expandedId === item.id ? "rotate-180 text-amber-600" : ""
                      }`} 
                    />
                    {item.title}
                  </h3>
                </div>
                
                <div 
                  className={`grid transition-all duration-300 ease-in-out ${
                    expandedId === item.id 
                      ? "grid-rows-[1fr] opacity-100 mt-5" 
                      : "grid-rows-[0fr] opacity-0 mt-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {/* 🔥 Font bumped to text-base */}
                    <p className="text-base text-neutral-500 font-mono leading-relaxed pr-4">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>

      {/* 3. Quote Section */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex flex-col md:flex-row items-center justify-center relative">
          
          <div className="bg-[#e9ebf0] p-12 md:p-20 rounded-2xl w-full md:w-3/5 relative z-0 md:mr-[-8%] mb-8 md:mb-0 shadow-sm">
            <p className="text-neutral-500 font-mono text-sm uppercase tracking-widest mb-6 text-center md:text-left font-bold">
              Quote Source
            </p>
            {/* 🔥 Font Size increased */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-neutral-700 font-medium leading-tight text-center md:text-left tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
              “Moda Source always deliver above and beyond”
            </h2>
          </div>

          <div className="w-full md:w-[45%] relative z-10 rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-[450px] shadow-2xl">
            <div className="absolute inset-0 bg-[#7a1ba6] mix-blend-multiply opacity-90 z-10"></div> 
            
            <img 
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80" 
              className="absolute inset-0 w-full h-full object-cover grayscale" 
              alt="Lifestyle Team Member" 
            />
            
            <div className="absolute inset-0 z-20 p-10 md:p-14 flex flex-col justify-center items-center text-center">
               <p className="text-white/80 font-mono text-sm uppercase tracking-widest mb-6 font-bold">
                 Lifestyle Team
               </p>
               {/* 🔥 Font Size increased */}
               <h2 className="text-3xl md:text-4xl text-white font-medium leading-snug drop-shadow-lg tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
                 “We trust Moda Source because they’re trustworthy”
               </h2>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}