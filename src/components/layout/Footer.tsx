"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // 🔥 Font size text-xs theke text-sm kora hoyeche
    <footer className="bg-white pt-20 pb-12 border-t border-gray-200 font-mono text-sm">
      
      {/* 🔥 Alignment Fixed: max-w-[1500px] matching Navbar */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Col 1: Logo */}
          <div>
            <div className="mb-8">
               <span className="text-3xl font-light tracking-widest text-neutral-800 font-sans">
                 MODA<span className="font-semibold text-neutral-900">SOURCE</span>
               </span>
            </div>
            {/* 🔥 Text size bumped for better visibility */}
            <div className="text-neutral-600 flex items-center gap-2 text-base">
              Part of the <span className="font-sans font-bold text-xl text-neutral-800 flex items-center gap-1"><div className="w-4 h-4 rounded-full bg-red-600"></div>PDS</span> Group
            </div>
          </div>

          {/* Col 2: Newsletter */}
          <div className="flex flex-col items-center text-center">
            {/* 🔥 Font bumped to text-base */}
            <p className="text-neutral-600 mb-6 leading-relaxed text-base">
              Sign up with your email address to receive<br/>news and updates.
            </p>
            <div className="flex w-full max-w-sm mb-6">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-1 border border-gray-300 px-4 py-3 outline-none focus:border-gray-500 text-sm"
              />
              <button className="bg-neutral-800 hover:bg-amber-600 text-white px-8 py-3 transition-colors text-sm font-medium">
                Sign Up
              </button>
            </div>
            <p className="text-neutral-500 mb-10">We respect your privacy.</p>
            <p className="text-neutral-500 font-medium">Copyright Moda Source {currentYear}.</p>
          </div>

          {/* Col 3: Address */}
          {/* 🔥 text-right, text-sm/text-base ar leading-loose kora hoyeche jate address gulo clear bojha jay */}
          <div className="text-left md:text-right text-neutral-600 leading-[1.8] text-sm">
            <p className="mb-6">
              Moda Source Ltd, 13th Floor,<br/>
              Autograph Tower, 67 & 68 Kemal<br/>
              Ataturk Avenue, Banani, Dhaka,<br/>
              <span className="border-b border-neutral-400 pb-0.5 text-neutral-800 font-medium">Bangladesh.</span>
            </p>
            <p className="mb-6">
              Plot No. 222, PDS Towers, 5th Floor,<br/>
              Udyog Vihar, Gurugram,<br/>
              <span className="border-b border-neutral-400 pb-0.5 text-neutral-800 font-medium">India.</span>
            </p>
            <p>
              7/F, Park Fook Industrial Building,<br/>
              615-617 Tai Nan West Street Cheung<br/>
              Sha Wan, Kowloon,<br/>
              <span className="border-b border-neutral-400 pb-0.5 text-neutral-800 font-medium">HongKong.</span>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}