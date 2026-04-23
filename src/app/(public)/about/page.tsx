"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function AboutPage() {
  const [content, setContent] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutContent = async () => {
      try {
        const res = await fetch("/api/v1/page-content/about");
        const data = await res.json();
        if (data.success && data.data) {
          setContent({
            title: data.data.title || "About Us",
            content: data.data.content || "Welcome to our company. We strive for excellence.",
          });
        } else {
          setContent({
            title: "About Moda Source",
            content: "We are a leading solution provider in apparel design, sourcing, and manufacturing. Our mission is to unleash your brand's potential globally.",
          });
        }
      } catch (error) {
        console.error("Failed to fetch about content", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutContent();
  }, []);

  return (
    <div className="w-full bg-white font-sans">
      {/* Navbar shoriye neya hoyeche karon eta layout e ache */}
      
      <main className="w-full">
        {/* Header Section */}
        <div className="bg-neutral-50 py-20 border-b border-neutral-100">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl text-neutral-800 tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
              {loading ? "Loading..." : content.title}
            </h1>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {loading ? (
            <div className="flex justify-center items-center py-24">
              <Loader2 size={40} className="animate-spin text-neutral-300" />
            </div>
          ) : (
            <div className="prose prose-lg prose-neutral max-w-none text-neutral-600 leading-relaxed font-mono text-sm md:text-base">
              {content.content.split("\n").map((paragraph, index) => (
                <p key={index} className="mb-6">
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {/* Extra Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16">
            <img 
              src="https://images.unsplash.com/photo-1605289982774-9a6fef564df8?auto=format&fit=crop&q=80" 
              alt="Our Office" 
              className="w-full h-80 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
            />
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80" 
              alt="Our Workspace" 
              className="w-full h-80 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </main>
      
      {/* Footer shoriye neya hoyeche karon eta layout e ache */}
    </div>
  );
}