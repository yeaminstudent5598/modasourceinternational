"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react"; // ChevronDown add kora holo

// Custom SVGs for Social Icons
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Navbar() {
  const [navItems, setNavItems] = useState<any[]>([]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null); // Dropdown state

  useEffect(() => {
    const fetchNavbar = async () => {
      try {
        const res = await fetch("/api/v1/navbar");
        const data = await res.json();
        if (data.success && data.data) {
          setNavItems(data.data.items || []);
        }
      } catch (error) {
        console.error("Failed to fetch navbar", error);
      }
    };
    fetchNavbar();
  }, []);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo (Left) */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <span className="text-3xl font-light tracking-widest text-neutral-800 font-sans">
              MODA<span className="font-semibold">SOURCE</span>
            </span>
          </Link>

          {/* Desktop Menu (Center-Right) */}
          <div className="hidden md:flex items-center space-x-8 h-full">
            {navItems.map((item, index) => (
              <div 
                key={index} 
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link 
                  href={item.href}
                  className="flex items-center gap-1 text-[13px] tracking-[0.1em] font-medium text-neutral-600 hover:text-neutral-900 uppercase transition-colors"
                >
                  {item.label}
                  {item.subItems && item.subItems.length > 0 && (
                    <ChevronDown size={14} className="mt-0.5 text-neutral-400" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.subItems && item.subItems.length > 0 && activeDropdown === index && (
                  <div className="absolute top-[calc(100%-1px)] left-0 w-56 bg-white shadow-lg border border-gray-100 py-3 animate-in fade-in slide-in-from-top-2">
                    {item.subItems.map((sub: any, subIdx: number) => (
                      <Link
                        key={subIdx}
                        href={sub.href}
                        className="block px-6 py-2.5 text-[12px] tracking-wider text-neutral-600 hover:text-amber-600 hover:bg-neutral-50 uppercase transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Social Icons (Far Right) */}
          <div className="hidden md:flex items-center space-x-3 ml-8">
            <a href="#" className="w-8 h-8 rounded-full bg-neutral-700 text-white flex items-center justify-center hover:bg-neutral-900 transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-neutral-700 text-white flex items-center justify-center hover:bg-neutral-900 transition-colors">
              <LinkedinIcon />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="text-neutral-800">
              {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen overflow-y-auto pb-24">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item, index) => (
              <div key={index} className="py-2 border-b border-gray-50 last:border-0">
                <Link href={item.href} onClick={() => setIsMobileOpen(false)} className="block py-2 text-sm uppercase tracking-wider text-neutral-800 font-medium">
                  {item.label}
                </Link>
                {/* Mobile Sub Items */}
                {item.subItems && item.subItems.length > 0 && (
                  <div className="pl-4 mt-2 space-y-3 border-l-2 border-neutral-100 py-2">
                    {item.subItems.map((sub: any, subIdx: number) => (
                      <Link
                        key={subIdx}
                        href={sub.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="block text-xs uppercase tracking-wider text-neutral-500 hover:text-amber-600"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}