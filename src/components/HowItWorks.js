import React from 'react';
import { Shirt, PenTool, Palette, Package } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    { icon: <Shirt size={32} />, title: "Choose Your Garment", desc: "Select from our premium range of high-quality apparel." },
    { icon: <PenTool size={32} />, title: "Create Your Art", desc: "Upload your design or use our creative studio tools." },
    { icon: <Palette size={32} />, title: "Select Details", desc: "Fine-tune colors, fabrics, and printing methods." },
    { icon: <Package size={32} />, title: "Get Your Royals", desc: "Enjoy swift, secure delivery of your masterpiece." }
  ];

  return (
    <section className="py-24 px-16 bg-white overflow-hidden">
      <div className="text-center mb-20">
        <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-2">Process</h3>
        <h2 className="text-5xl font-serif font-black" style={{ color: '#002060' }}>HOW IT WORKS</h2>
      </div>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative">
        {steps.map((step, index) => (
          <div key={index} className="group relative flex flex-col items-center text-center">
            {/* Step Number Circle */}
            <div className="absolute -top-4 -right-2 text-6xl font-black text-gray-50 opacity-10 group-hover:opacity-20 transition-opacity">
              0{index + 1}
            </div>

            {/* Icon Container with Floating Effect */}
            <div 
              className="mb-8 p-8 rounded-full border border-gray-100 shadow-xl bg-white group-hover:border-[#d4af37] transition-all duration-500 ease-in-out group-hover:-translate-y-3"
              style={{ color: '#002060' }}
            >
              {step.icon}
            </div>
            
            <h4 className="font-serif font-bold text-xl mb-4" style={{ color: '#002060' }}>
              {step.title}
            </h4>
            <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}