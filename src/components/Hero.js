import React from 'react';

export default function Hero() {
  return (
    <section className="relative py-32 px-8 flex flex-col items-center justify-center text-center bg-[#fdfaf5] overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#002060]/5 rounded-full blur-3xl"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl">
        <span className="text-[#d4af37] font-bold tracking-[0.3em] uppercase text-sm mb-6 block">
          Welcome to the Dynasty
        </span>
        
        <h2 className="text-7xl md:text-8xl font-serif font-black mb-8 leading-[0.9] tracking-tighter" style={{ color: '#002060' }}>
          WEAR YOUR <br/> <span className="italic font-light">ROYALTY</span>
        </h2>
        
        <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-xl mx-auto leading-relaxed font-light">
          Premium custom apparel tailored for Kings & Queens. 
          Unleash your creativity and design a legacy that speaks for itself.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            className="group px-10 py-5 rounded-full font-bold text-white transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,32,96,0.3)] hover:-translate-y-1" 
            style={{ backgroundColor: '#002060' }}
          >
            START DESIGNING
            <span className="ml-2 opacity-50 group-hover:translate-x-1 transition-transform inline-block">→</span>
          </button>
          
          <button 
            className="px-10 py-5 rounded-full font-bold border-2 border-[#002060] text-[#002060] transition-all duration-300 hover:bg-[#002060] hover:text-white hover:-translate-y-1" 
          >
            BROWSE COLLECTIONS
          </button>
        </div>
      </div>
    </section>
  );
}