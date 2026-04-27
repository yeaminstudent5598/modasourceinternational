"use client";

import { useState, useEffect } from "react";
import { Loader2, Plus, Minus } from "lucide-react";

export default function AboutPage() {
  const [content, setContent] = useState({ title: "", content: "" });
  const [brands, setBrands] = useState<any[]>([]); // Dynamic Brands State
  const [loading, setLoading] = useState(true);
  const [openCommitment, setOpenCommitment] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Eksathe About Content ebong Brands Data fetch korchi
        const [aboutRes, brandsRes] = await Promise.all([
          fetch("/api/v1/page-content/about").catch(() => null),
          fetch("/api/v1/brands").catch(() => null)
        ]);

        // About Content Logic
        if (aboutRes && aboutRes.ok) {
          const data = await aboutRes.json();
          if (data.success && data.data) {
            setContent({
              title: data.data.title || "One stop destination for apparel needs.",
              content: data.data.content || "Established in 2010, we embarked on a journey fuelled by a vision to carve a niche in the fashion industry...",
            });
          }
        } else {
          setContent({
            title: "One stop destination for apparel needs.",
            content: "Established in 2010, we embarked on a journey fuelled by a vision to carve a niche in the fashion industry. Today, we've evolved into a reputable company offering a comprehensive destination for all apparel needs, dedicated to inspiring and captivating customers through innovative solutions that foster long-term loyalty. As a dynamic and empowered team, we lead Moda Source as a design-centric organization, with offices and showrooms strategically located in Bangladesh and India, ensuring efficient service and competitive pricing for our valued clientele.",
          });
        }

        // Brands Logic
        if (brandsRes && brandsRes.ok) {
          const brandData = await brandsRes.json();
          if (brandData.success) {
            setBrands(brandData.data);
          }
        }

      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const commitments = [
    { id: 1, title: "Environmental", details: "We are committed to reducing our carbon footprint and implementing sustainable practices across our supply chain." },
    { id: 2, title: "Social", details: "Ensuring fair wages, safe working conditions, and empowerment for all workers in our partner facilities." },
    { id: 3, title: "Governance", details: "Maintaining transparency, ethical business practices, and strict compliance with international laws." },
    { id: 4, title: "Global Compliance Standards", details: "Adhering strictly to SEDEX, BSCI, and OEKO-TEX standards across all manufacturing processes." }
  ];

  const toggleCommitment = (id: number) => {
    setOpenCommitment(openCommitment === id ? null : id);
  };

  return (
    <div className="w-full bg-white font-sans selection:bg-amber-100">
      
      {/* 🚀 CSS Animation for Infinite Marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          display: flex;
          width: max-content;
        }
        .marquee-container:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}} />

      {/* 1. Hero Section */}
      <div className="relative w-full h-[60vh] md:h-[75vh] flex items-center">
        <img 
          src="https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?auto=format&fit=crop&w=1600&q=70" 
          alt="Apparel Manufacturing" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 mix-blend-multiply"></div>
        <div className="relative z-10 max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-5xl md:text-[64px] lg:text-[80px] font-bold text-white max-w-4xl leading-tight tracking-tight">
            One stop destination for apparel needs.
          </h1>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2. Intro & Mission Section */}
        <div className="py-24 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          <div className="font-mono text-base md:text-lg text-neutral-600 leading-relaxed text-justify">
            {loading ? (
               <Loader2 size={24} className="animate-spin text-neutral-300" />
            ) : (
               <p>{content.content}</p>
            )}
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-medium text-neutral-800 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Our Mission
            </h2>
            <p className="font-mono text-base md:text-lg text-neutral-600 leading-relaxed">
              To achieve sustained growth through visionary leadership, a dynamic team, and unwavering commitment to exceeding customer expectations, while empowering our associates to realize their aspirations.
            </p>
          </div>
        </div>

        {/* 3. Customers & Map Section */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
             <h2 className="text-5xl md:text-6xl font-medium text-neutral-800 tracking-tight mb-8" style={{ fontFamily: 'Georgia, serif' }}>
              Our Customers
            </h2>
            <p className="font-mono text-base md:text-lg text-neutral-600 leading-relaxed max-w-lg">
              Our diverse clientele in the fashion and apparel industry spans the globe, encompassing a wide array of international brands, retailers, and manufacturers.
            </p>
          </div>
          <div className="space-y-4">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=70" className="w-full h-64 object-cover grayscale" alt="Global Reach" />
          </div>
        </div>

        {/* 🔥 Animated Brands Logo Marquee (Only Dynamic Brands) 🔥 */}
        <div className="py-16 border-t border-neutral-100 overflow-hidden marquee-container">
          {brands.length > 0 && (
            <div className="animate-marquee items-center gap-12 md:gap-20 px-6">
              {/* Animation ta smooth korar jonno array ke duplicate kora hoyeche */}
              {[...brands, ...brands].map((brand, index) => (
                <img 
                  key={`${brand._id}-${index}`}
                  src={brand.logoUrl} 
                  alt={brand.name} 
                  className="max-h-12 md:max-h-16 w-auto object-contain opacity-50 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 4. Our Team Section */}
      <div className="bg-[#f8f8f8] py-24">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-medium text-neutral-800 tracking-tight mb-8" style={{ fontFamily: 'Georgia, serif' }}>
                Our Team
              </h2>
              <h4 className="font-mono text-sm font-bold text-neutral-800 mb-4 uppercase tracking-widest">Working at Moda Source</h4>
              <p className="font-mono text-base md:text-lg text-neutral-600 leading-relaxed text-justify">
                Moda Source is a dynamic and young organization that prides itself on a culture of entrepreneurship and employee ownership. Every team member is considered its most valuable asset, and the company is committed to their professional development. By providing extensive training and fostering an engaging and supportive environment, we ensure that each employee has the opportunity to grow and thrive. This approach not only drives innovation and excellence but also builds a strong, motivated workforce dedicated to the company's success.
              </p>
            </div>
            <div>
               <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=70" className="w-full object-cover rounded-sm shadow-md" alt="Our Team" />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Our Founder Section */}
      <div className="bg-[#1e1e1e] text-white py-24">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
               <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80" className="w-full max-w-md mx-auto object-cover rounded-sm grayscale" alt="Founder" />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h4 className="font-mono text-sm font-bold text-neutral-400 uppercase tracking-widest mb-2">Our Founder</h4>
              <p className="font-mono text-base md:text-lg leading-relaxed text-neutral-300 text-justify">
                Our Founder began his illustrious journey in the apparel industry in 1994, steadily rising through the ranks from a trainee to roles in product development, technical operations, merchandising, and factory management. With over 30 years of diverse experience, he founded Moda Source to redefine the art of sourcing by seamlessly integrating creativity with practicality.
              </p>
              <p className="font-mono text-base md:text-lg leading-relaxed text-neutral-300 text-justify">
                Under his visionary leadership, the company has evolved into a premier sourcing solutions provider, celebrated for its innovative approach to fabrics, sustainability, global sourcing, and design.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Commitments & Vision Section */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-medium text-neutral-800 tracking-tight mb-12" style={{ fontFamily: 'Georgia, serif' }}>
              Our Commitments
            </h2>
            <div className="space-y-2 border-t border-neutral-200">
              {commitments.map((item) => (
                <div key={item.id} className="border-b border-neutral-200">
                  <button 
                    onClick={() => toggleCommitment(item.id)}
                    className="w-full py-6 flex justify-between items-center text-left hover:text-amber-600 transition-colors"
                  >
                    <span className="text-xl md:text-2xl text-neutral-800 font-medium">{item.title}</span>
                    {openCommitment === item.id ? <Minus size={24} className="text-neutral-400" /> : <Plus size={24} className="text-neutral-400" />}
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openCommitment === item.id ? "max-h-40 pb-6 opacity-100" : "max-h-0 opacity-0"}`}>
                    <p className="text-base font-mono text-neutral-500 leading-relaxed">{item.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#e4dcf1] p-12 md:p-16 rounded-sm flex flex-col justify-center">
            <h2 className="text-5xl md:text-6xl font-medium text-neutral-800 tracking-tight mb-12" style={{ fontFamily: 'Georgia, serif' }}>
              Our Vision<br/>and Values
            </h2>
            <div className="space-y-10">
              <div>
                <h4 className="font-mono text-sm md:text-base font-bold text-neutral-800 uppercase tracking-widest mb-3">Vision</h4>
                <p className="font-mono text-base md:text-lg text-neutral-700 leading-relaxed">
                  Be the most dependable Global Sourcing Company, delivering innovative fashion solutions with strong customer relationships and vendor partnerships.
                </p>
              </div>
              <div>
                <h4 className="font-mono text-sm md:text-base font-bold text-neutral-800 uppercase tracking-widest mb-4">Values</h4>
                <ul className="space-y-4 font-mono text-base md:text-lg text-neutral-700">
                  <li>1. Trust, Integrity & Ethics</li>
                  <li>2. People First</li>
                  <li>3. Customer Relationships</li>
                  <li>4. Ownership of Business</li>
                  <li>5. Teamwork & Collaboration</li>
                  <li>6. Innovation</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}