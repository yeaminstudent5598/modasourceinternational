"use client";

import React from "react";

export default function ESGPage() {
  return (
    <div className="w-full bg-white font-sans min-h-screen">
      
      {/* ─── SPLIT SCREEN LAYOUT ─── */}
      <div className="flex flex-col lg:flex-row w-full min-h-screen">
        
        {/* LEFT SIDE: Content & Text (Perfectly Left Aligned) */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-start px-8 sm:px-12 md:px-16 lg:pl-[10%] lg:pr-16 xl:pl-[12%] py-20 bg-white">
          
          {/* Big Titles */}
          <h1 
            className="text-5xl md:text-[64px] lg:text-[72px] font-bold text-neutral-800 leading-[1.1] tracking-tight mb-12 uppercase" 
            style={{ fontFamily: "Georgia, serif" }}
          >
            ENVIRONMENTAL.
            <br />
            <span className="font-light capitalize">Sustainability.</span>
            <br />
            <span className="font-light capitalize">Recycle.</span>
          </h1>

          {/* Text Content (Screenshot exact text) */}
          <div className="space-y-8 max-w-[500px] w-full">
            
            {/* Sustainability */}
            <div>
              <h3 
                className="text-sm font-bold text-neutral-900 tracking-widest uppercase mb-2"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                Sustainability-
              </h3>
              <p 
                className="text-sm md:text-base text-neutral-600 leading-relaxed"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                Air emission, Energy, water Use, chemical management, waste management.
              </p>
            </div>

            {/* Social */}
            <div>
              <h3 
                className="text-sm font-bold text-neutral-900 tracking-widest uppercase mb-2"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                SOCIAL-
              </h3>
              <p 
                className="text-sm md:text-base text-neutral-600 leading-relaxed"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                CSR, Child & Juvenile Labor, Wages & Benefits, employment relationship, Occupational & workplace safety.
              </p>
            </div>

            {/* Governance */}
            <div>
              <h3 
                className="text-sm font-bold text-neutral-900 tracking-widest uppercase mb-2"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                GOVERNANCE-
              </h3>
              <p 
                className="text-sm md:text-base text-neutral-600 leading-relaxed"
                style={{ fontFamily: "Courier New, monospace" }}
              >
                Legal & Regulatory Compliance, Transparency & Reporting, Customer & Brand reputation.
              </p>
            </div>
            
          </div>

          {/* SVG Venn Diagram (Left Aligned matching the text) */}
          <div className="mt-16 w-full max-w-[320px]">
            <svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" className="w-full block">
              {/* Environment circle */}
              <circle cx="160" cy="90" r="90" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.8" />
              {/* Governance circle */}
              <circle cx="105" cy="195" r="90" fill="none" stroke="#0ea5e9" strokeWidth="2" opacity="0.8" />
              {/* Social circle */}
              <circle cx="215" cy="195" r="90" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.8" />

              {/* Center ESG */}
              <circle cx="160" cy="165" r="22" fill="#1e293b" opacity="0.9" />
              <text x="160" y="169" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontFamily="sans-serif">ESG</text>

              {/* Labels */}
              <text x="160" y="52" textAnchor="middle" fill="#166534" fontSize="13" fontWeight="bold" fontFamily="sans-serif">Environment</text>
              <text x="62" y="240" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="bold" fontFamily="sans-serif">Governance</text>
              <text x="258" y="240" textAnchor="middle" fill="#b45309" fontSize="13" fontWeight="bold" fontFamily="sans-serif">Social</text>

              {/* Icons (Emoji) */}
              <text x="160" y="80" textAnchor="middle" fontSize="18">♻️</text>
              <text x="75" y="200" textAnchor="middle" fontSize="16">⚙️</text>
              <text x="245" y="200" textAnchor="middle" fontSize="16">🤝</text>
            </svg>
          </div>

        </div>

        {/* RIGHT SIDE: Green Nature Visual (NO PEOPLE) */}
        <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-screen bg-neutral-900 border-l border-neutral-100">
          <div className="sticky top-0 w-full h-full lg:h-screen">
            
            {/* Deep layered green background gradient */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(135deg, #0a2e1a 0%, #1a4a2a 25%, #2d6b3f 50%, #1e5530 75%, #0d3320 100%)",
              }}
            />

            {/* Leaf texture overlay (Safe image) */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `url("https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                mixBlendMode: "overlay",
              }}
            />

            {/* ESG text watermark in background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p
                  className="text-[100px] md:text-[140px] font-bold text-white/5 leading-none select-none"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  ESG
                </p>
                <div className="mt-8 space-y-4 text-center">
                  <p className="text-white/50 text-xs md:text-sm font-mono uppercase tracking-[0.5em]">
                    Environmental
                  </p>
                  <div className="w-8 h-[1px] bg-white/20 mx-auto" />
                  <p className="text-white/50 text-xs md:text-sm font-mono uppercase tracking-[0.5em]">
                    Social
                  </p>
                  <div className="w-8 h-[1px] bg-white/20 mx-auto" />
                  <p className="text-white/50 text-xs md:text-sm font-mono uppercase tracking-[0.5em]">
                    Governance
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}