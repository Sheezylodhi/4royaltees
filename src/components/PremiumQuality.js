import React from 'react';
import { ShieldCheck, Zap, Layers3, Truck } from 'lucide-react';

export default function PremiumQuality() {
  const qualities = [
    { icon: <Layers3 size={32} />, title: "Premium Fabric", desc: "100% combed cotton, engineered for ultimate softness and long-lasting durability." },
    { icon: <Zap size={32} />, title: "DTG Technology", desc: "State-of-the-art printing for vibrant, color-fast designs that never fade." },
    { icon: <ShieldCheck size={32} />, title: "3-Step QC", desc: "Every garment passes a rigorous inspection before it reaches your hands." },
    { icon: <Truck size={32} />, title: "Swift Delivery", desc: "Fast, tracked shipping so your royal delivery arrives exactly when promised." }
  ];

  return (
    <section className="py-24 px-16 bg-[#fdfaf5] relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

      <div className="text-center mb-20">
        <h2 className="text-5xl font-serif font-black" style={{ color: '#002060' }}>
          OUR PREMIUM QUALITY
        </h2>
        <p className="mt-4 text-gray-500 max-w-lg mx-auto">
          We don't just sell apparel; we craft experiences with uncompromising standards.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {qualities.map((q, index) => (
          <div 
            key={index} 
            className="group relative p-8 bg-white rounded-3xl border border-gray-100 shadow-xl hover:border-[#d4af37] transition-all duration-500 ease-in-out hover:-translate-y-2"
          >
            {/* Icon Container with Glow Effect */}
            <div className="mb-8 p-4 rounded-2xl inline-block transition-colors duration-500 group-hover:bg-[#d4af37]/10" style={{ color: '#d4af37' }}>
              {q.icon}
            </div>
            
            <h4 className="font-serif font-bold text-xl mb-4" style={{ color: '#002060' }}>
              {q.title}
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
              {q.desc}
            </p>
            
            {/* Subtle bottom indicator */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#d4af37] group-hover:w-full transition-all duration-500 rounded-b-3xl"></div>
          </div>
        ))}
      </div>
    </section>
  );
}