import React from 'react';

export default function Newsletter() {
  return (
    <section className="py-24 px-8 relative overflow-hidden bg-[#002060]">
      {/* Decorative Golden Glow */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-3xl"></div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Title with Serif font effect */}
        <h3 className="text-5xl font-serif font-black text-white mb-6 tracking-tight">
          JOIN THE ROYAL COURT
        </h3>
        
        <p className="text-gray-400 mb-12 text-lg font-light leading-relaxed">
          Sign up to our newsletter for exclusive access to royal trends, 
          VIP offers, and early drops.
        </p>
        
        {/* Input & Button Container */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <input 
            type="email" 
            placeholder="Enter your royal email..." 
            className="px-8 py-5 rounded-2xl w-full sm:w-[450px] outline-none text-white bg-white/5 border border-white/10 focus:border-[#d4af37] transition-all placeholder:text-gray-500"
          />
          <button 
            className="px-10 py-5 rounded-2xl font-bold text-[#002060] transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            style={{ backgroundColor: '#d4af37' }}
          >
            SIGN UP
          </button>
        </div>
        
        {/* Small Trust Note */}
        <p className="mt-6 text-gray-500 text-xs uppercase tracking-[0.2em]">
          No spam, just royal updates.
        </p>
      </div>
    </section>
  );
}