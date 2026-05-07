"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronRight, PackageSearch } from "lucide-react";

// Social Icons (LinkedIn, YouTube, WhatsApp)
const LinkedinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>);
const YoutubeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>);
const WhatsappIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>);

export default function Navbar() {
  const [productMenu, setProductMenu] = useState<any>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMainIndex, setActiveMainIndex] = useState<number | null>(null);

  // 🔥 Menu Items Updated based on Client Feedback
  const navLinks = [
    { label: "About Us", href: "/about" },
    { label: "Our Capabilities", href: "/services" }, // Changed from "Our Services"
    // Products dropdown goes here automatically in the render
    { label: "Why Us", href: "/why-us" },
    { label: "Quality & ESG", href: "/esg" }, // Changed from "ESG"
    { label: "Contact Us", href: "/contact" }
  ];

  useEffect(() => {
    // Dynamic products fetching
    const fetchCategories = async () => {
      try {
        const catRes = await fetch("/api/v1/categories");
        const catData = await catRes.json();

        if (catData.success && catData.data) {
          const allCats = catData.data;
          const mainCats = allCats.filter((c: any) => !c.parent);
          const subCats = allCats.filter((c: any) => c.parent);

          setProductMenu({
            label: "Products",
            mainCategories: mainCats.map((main: any) => ({
              ...main,
              subCategories: subCats.filter((sub: any) => String(sub.parent) === String(main._id))
            }))
          });
        }
      } catch (error) {
        console.error("Error loading categories", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    // 🔥 Helvetica Font applied to the entire Navbar container
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* 1. Logo (Left Aligned) - 🔥 Updated to use your local image */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <img 
              src="/modsourcelogo.png" 
              alt="Moda Source Logo" 
              className="h-10 md:h-14 w-auto object-contain" 
            />
          </Link>

          {/* 2. Desktop Menu (Center Aligned) */}
          <div className="hidden md:flex flex-1 justify-center items-center space-x-6 lg:space-x-10 h-full">
            
            {/* Link 1 & 2 */}
            <Link href={navLinks[0].href} className="group relative text-[13px] lg:text-[14px] tracking-[0.1em] font-medium text-neutral-700 uppercase hover:text-[#C89B3C] transition-colors py-2">
              {navLinks[0].label}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B3C] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </Link>
            
            <Link href={navLinks[1].href} className="group relative text-[13px] lg:text-[14px] tracking-[0.1em] font-medium text-neutral-700 uppercase hover:text-[#C89B3C] transition-colors py-2">
              {navLinks[1].label}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B3C] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </Link>

            {/* Dynamic Products Nested Menu (Middle) */}
            {productMenu && (
              <div 
                className="relative h-full flex items-center group cursor-pointer"
                onMouseLeave={() => setActiveMainIndex(null)}
              >
                <div className="group/dropdown relative flex items-center gap-1.5 text-[13px] lg:text-[14px] tracking-[0.1em] font-medium text-neutral-700 uppercase hover:text-[#C89B3C] transition-colors py-2">
                  <PackageSearch size={18} className="text-[#C89B3C]" />
                  {productMenu.label}
                  <ChevronDown size={16} className="mt-0.5 text-neutral-400 group-hover:rotate-180 transition-transform" />
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B3C] scale-x-0 group-hover/dropdown:scale-x-100 transition-transform origin-left duration-300"></span>
                </div>

                {/* Dropdowns - Clean white with subtle shadow */}
                <div className="absolute top-[calc(100%-1px)] left-1/2 -translate-x-1/2 w-[280px] bg-white shadow-md border border-gray-100 py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {productMenu.mainCategories.map((main: any, idx: number) => (
                    <div key={main._id} className="relative group/sub" onMouseEnter={() => setActiveMainIndex(idx)}>
                      <Link href={`/products/${main.slug}`} className="flex justify-between items-center px-6 py-3.5 text-[13px] tracking-widest text-neutral-600 hover:text-[#C89B3C] hover:bg-neutral-50 uppercase transition-colors">
                        {main.name}
                        {main.subCategories.length > 0 && <ChevronRight size={16} />}
                      </Link>

                      {main.subCategories.length > 0 && activeMainIndex === idx && (
                        <div className="absolute top-0 left-full w-[260px] bg-white shadow-md border border-gray-100 py-3 animate-in fade-in slide-in-from-left-2">
                          {main.subCategories.map((sub: any) => (
                            <Link key={sub._id} href={`/products/${sub.slug}`} className="block px-6 py-3.5 text-[13px] tracking-widest text-neutral-500 hover:text-[#C89B3C] hover:bg-neutral-50 uppercase transition-colors">
                              {sub.label || sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Links 3, 4, 5 (Why Us, Quality & ESG, Contact Us) */}
            <Link href={navLinks[2].href} className="group relative text-[13px] lg:text-[14px] tracking-[0.1em] font-medium text-neutral-700 uppercase hover:text-[#C89B3C] transition-colors py-2">
              {navLinks[2].label}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B3C] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </Link>
            
            <Link href={navLinks[3].href} className="group relative text-[13px] lg:text-[14px] tracking-[0.1em] font-medium text-neutral-700 uppercase hover:text-[#C89B3C] transition-colors py-2">
              {navLinks[3].label}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B3C] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </Link>
            
            <Link href={navLinks[4].href} className="group relative text-[13px] lg:text-[14px] tracking-[0.1em] font-medium text-neutral-700 uppercase hover:text-[#C89B3C] transition-colors py-2">
              {navLinks[4].label}
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89B3C] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
            </Link>
          </div>

          {/* 3. Social Icons (Right Aligned) */}
          <div className="hidden md:flex items-center justify-end w-48 space-x-3">
            {/* 🔥 Social icon hover colors also updated to match the gold theme */}
            <a href="#" className="w-9 h-9 rounded-full bg-neutral-800 text-white flex items-center justify-center hover:bg-[#C89B3C] transition-colors"><LinkedinIcon /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-neutral-800 text-white flex items-center justify-center hover:bg-[#C89B3C] transition-colors"><YoutubeIcon /></a>
            <a href="#" className="w-9 h-9 rounded-full bg-neutral-800 text-white flex items-center justify-center hover:bg-[#C89B3C] transition-colors"><WhatsappIcon /></a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="text-neutral-800 hover:text-[#C89B3C] transition-colors">
              {isMobileOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen overflow-y-auto pb-24">
          <div className="px-6 py-6 space-y-4">
            
            {navLinks.slice(0, 2).map((item, index) => (
              <Link key={index} href={item.href} onClick={() => setIsMobileOpen(false)} className="block py-3 text-base uppercase tracking-widest text-neutral-800 font-medium border-b border-gray-50 hover:text-[#C89B3C] transition-colors">
                {item.label}
              </Link>
            ))}
            
            {/* Products Mobile Section */}
            <div className="py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C89B3C] font-bold mb-5">Products</p>
              {productMenu?.mainCategories.map((main: any) => (
                <div key={main._id} className="mb-5 pl-2">
                  <Link href={`/products/${main.slug}`} onClick={() => setIsMobileOpen(false)} className="block font-semibold text-neutral-800 uppercase text-sm tracking-wider mb-3 hover:text-[#C89B3C] transition-colors">
                    {main.name}
                  </Link>
                  <div className="pl-5 space-y-3 border-l-2 border-neutral-100">
                    {main.subCategories.map((sub: any) => (
                      <Link key={sub._id} href={`/products/${sub.slug}`} onClick={() => setIsMobileOpen(false)} className="block text-sm text-neutral-500 uppercase tracking-widest py-1 hover:text-[#C89B3C] transition-colors">
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {navLinks.slice(2).map((item, index) => (
              <Link key={index} href={item.href} onClick={() => setIsMobileOpen(false)} className="block py-3 text-base uppercase tracking-widest text-neutral-800 font-medium border-b border-gray-50 hover:text-[#C89B3C] transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}