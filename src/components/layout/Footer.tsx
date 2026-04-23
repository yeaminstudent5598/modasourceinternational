import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-200 font-mono text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Col 1: Logo */}
          <div>
            <div className="mb-8">
               <span className="text-3xl font-light tracking-widest text-neutral-800 font-sans">
                 MODA<span className="font-semibold text-amber-500">SOURCE</span>
               </span>
            </div>
            <div className="text-neutral-500 flex items-center gap-2">
              Part of the <span className="font-sans font-bold text-lg text-neutral-800 flex items-center gap-1"><div className="w-4 h-4 rounded-full bg-red-600"></div>PDS</span> Group
            </div>
          </div>

          {/* Col 2: Newsletter */}
          <div className="flex flex-col items-center text-center">
            <p className="text-neutral-600 mb-6 leading-relaxed">
              Sign up with your email address to receive<br/>news and updates.
            </p>
            <div className="flex w-full max-w-sm mb-6">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-1 border border-gray-300 px-4 py-2.5 outline-none focus:border-gray-500"
              />
              <button className="bg-neutral-700 hover:bg-neutral-900 text-white px-6 py-2.5 transition-colors">
                Sign Up
              </button>
            </div>
            <p className="text-neutral-500 mb-10">We respect your privacy.</p>
            <p className="text-neutral-500">Copyright Moda Source {currentYear}.</p>
          </div>

          {/* Col 3: Address */}
          <div className="text-right text-neutral-600 leading-relaxed">
            <p className="mb-4">
              Moda Source Ltd, 13th Floor,<br/>
              Autograph Tower, 67 & 68 Kemal<br/>
              Ataturk Avenue, Banani, Dhaka,<br/>
              <span className="border-b border-neutral-400">Bangladesh.</span>
            </p>
            <p className="mb-4">
              Plot No. 222, PDS Towers, 5th Floor,<br/>
              Udyog Vihar, Gurugram,<br/>
              <span className="border-b border-neutral-400">India.</span>
            </p>
            <p>
              7/F, Park Fook Industrial Building,<br/>
              615-617 Tai Nan West Street Cheung<br/>
              Sha Wan, Kowloon,<br/>
              <span className="border-b border-neutral-400">HongKong.</span>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}