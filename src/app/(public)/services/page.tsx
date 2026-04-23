"use client";

import { useState, useEffect } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const [content, setContent] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServicesContent = async () => {
      try {
        const res = await fetch("/api/v1/page-content/services");
        const data = await res.json();
        if (data.success && data.data) {
          setContent({
            title: data.data.title || "Our Services",
            content: data.data.content || "We provide world-class sourcing and design solutions.",
          });
        }
      } catch (error) {
        console.error("Failed to fetch services content", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServicesContent();
  }, []);

  const serviceHighlights = [
    "End-to-end Product Development",
    "Global Factory Compliance Monitoring",
    "Advanced 3D Virtual Sampling",
    "Strict Quality Assurance Protocols",
    "Efficient Supply Chain Management"
  ];

  return (
    <div className="w-full bg-white font-sans">
      {/* Header Section */}
      <div className="bg-neutral-50 py-24 border-b border-neutral-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-amber-600 font-mono text-xs uppercase tracking-[0.3em] mb-4 block">What We Offer</span>
          <h1 className="text-4xl md:text-6xl text-neutral-800 tracking-tight leading-tight max-w-2xl" style={{ fontFamily: "Georgia, serif" }}>
            {loading ? "Loading..." : content.title}
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Left Side: Detailed Description */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex py-12">
                <Loader2 size={32} className="animate-spin text-neutral-300" />
              </div>
            ) : (
              <div className="prose prose-neutral max-w-none text-neutral-600 leading-relaxed font-mono text-sm md:text-base">
                {content.content.split("\n").map((paragraph, index) => (
                  <p key={index} className="mb-8">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {/* Visual Callout */}
            <div className="mt-12 p-10 bg-neutral-900 text-white rounded-sm">
               <h3 className="text-2xl font-light mb-6" style={{ fontFamily: "Georgia, serif" }}>Precision & Excellence</h3>
               <p className="text-neutral-400 font-mono text-xs leading-relaxed">
                 Our multi-stage inspection process ensures that every garment produced meets the highest international standards, from fabric strength to stitch precision.
               </p>
            </div>
          </div>

          {/* Right Side: Highlights & Image */}
          <div className="space-y-10">
            <div className="bg-neutral-50 p-8 border border-neutral-100">
              <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-6">Key Expertise</h4>
              <ul className="space-y-4">
                {serviceHighlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-neutral-600 font-mono">
                    <CheckCircle2 size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <img 
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80" 
              alt="Manufacturing" 
              className="w-full h-80 object-cover grayscale brightness-90"
            />
          </div>

        </div>
      </div>
    </div>
  );
}