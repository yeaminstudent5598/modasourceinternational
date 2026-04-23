"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ChevronDown, ChevronUp, Play } from "lucide-react";

export default function HomePage() {
  const [heroBanner, setHeroBanner] = useState<any>(null);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);

  useEffect(() => {
    // Admin theke banner fetch korchi
    const fetchBanners = async () => {
      try {
        const res = await fetch("/api/v1/banners");
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          setHeroBanner(data.data[0]); // Prothom banner ta dekhabe
        }
      } catch (error) {
        console.error("Error fetching banner", error);
      }
    };
    fetchBanners();
  }, []);

  const accordionItems = [
    "Design Services",
    "Fabric Research & Development",
    "Technical Services",
    "Quality Control",
    "Global Logistics"
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Navbar />
      
      <main className="flex-grow w-full">
        {/* 1. Hero Image Section */}
        <div className="w-full h-[50vh] md:h-[65vh] bg-neutral-200">
          <img 
            src={heroBanner?.imageUrl || "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80"} 
            alt="Hero" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* 2. Hero Text Section */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-[54px] text-neutral-800 mb-6 tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
            {heroBanner?.title || "Global Reach, Local Expertise."}
          </h1>
          <p className="text-neutral-500 font-mono text-sm tracking-wide">
            {heroBanner?.subtitle || "Solution provider in apparel design, sourcing, and manufacturing."}
          </p>
        </div>

        {/* 3. Services Accordion & Image Grid */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left: Accordion */}
            <div className="space-y-0">
              <div className="border-t border-neutral-300"></div>
              {accordionItems.map((item, index) => (
                <div key={index} className="border-b border-neutral-300">
                  <button 
                    onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                    className="w-full py-5 flex justify-between items-center text-left text-lg text-neutral-700 tracking-wide hover:text-neutral-900 transition-colors font-light"
                    style={{ fontFamily: "monospace" }} // Matching the font style from image
                  >
                    {item}
                    {activeAccordion === index ? <ChevronUp size={20} className="text-neutral-400" /> : <ChevronDown size={20} className="text-neutral-400" />}
                  </button>
                  {/* Dropdown content if active */}
                  {activeAccordion === index && (
                    <div className="pb-6 text-sm text-neutral-500 pr-8 leading-relaxed">
                      Comprehensive {item.toLowerCase()} tailored to meet your brand's unique needs and global standards.
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right: Masonry Image Grid */}
            <div className="grid grid-cols-2 gap-2">
               <div className="space-y-2">
                 <img src="https://images.unsplash.com/photo-1516826957135-700ede19c6ce?auto=format&fit=crop&q=80" alt="Img 1" className="w-full aspect-square object-cover" />
                 <img src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80" alt="Img 2" className="w-full aspect-[4/3] object-cover" />
               </div>
               <div className="space-y-2">
                 <div className="grid grid-cols-2 gap-2">
                   <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80" alt="Img 3" className="w-full aspect-square object-cover" />
                   <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80" alt="Img 4" className="w-full aspect-square object-cover" />
                 </div>
                 <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80" alt="Img 5" className="w-full aspect-square object-cover" />
               </div>
            </div>
          </div>
        </div>

        {/* 4. Video & Potential Section */}
        <div className="bg-[#fcfcfc] py-24 mt-12 border-t border-neutral-100">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              {/* Left: Video Player Mockup */}
              <div className="relative aspect-video bg-neutral-900 group cursor-pointer w-full shadow-lg">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" alt="Video thumbnail" className="w-full h-full object-cover opacity-80" />
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border border-white/50 bg-black/40 backdrop-blur-sm flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <Play className="text-white ml-1" size={24} fill="currentColor" />
                  </div>
                </div>
                {/* Video Controls bar (Fake) */}
                <div className="absolute bottom-0 w-full p-4 flex justify-between text-white text-xs font-mono bg-gradient-to-t from-black/80 to-transparent">
                   <span>00:00 / 01:42</span>
                   <div className="flex gap-4">
                     <span>Volume</span>
                     <span>Settings</span>
                     <span>Fullscreen</span>
                   </div>
                </div>
              </div>

              {/* Right: Text Content */}
              <div className="pr-12">
                <h2 className="text-[50px] leading-[1.1] text-neutral-800 mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  Unleashing<br/>your potential
                </h2>
                <p className="text-sm text-neutral-500 font-mono leading-relaxed mb-8">
                  Elevate your business with our unparalleled expertise and tailored solutions, designed to optimize your brand's success in a dynamic industry. From trend forecasting to global logistics, we're your trusted partner committed to driving innovation and growth in the world of fashion.
                </p>
                <button className="bg-neutral-600 hover:bg-neutral-800 text-white px-8 py-3 rounded-full text-sm font-medium transition-colors">
                  Learn More
                </button>
              </div>

            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}