"use client";
import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CustomerRoyals() {
  const reviews = [
    { name: "Sarah J.", text: "Absolutely premium quality, my design looks perfect and the fabric is so soft!" },
    { name: "Michael R.", text: "The custom printing is incredibly sharp. Best royal apparel I've ever owned." },
    { name: "Elena K.", text: "Customer service was amazing, and the delivery was faster than expected." },
    { name: "David L.", text: "The fit is perfect! Really appreciate the attention to detail on the embroidery." }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="text-center mb-16">
        <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-2">Testimonials</h3>
        <h2 className="text-5xl font-serif font-black" style={{ color: '#002060' }}>CUSTOMER ROYALS</h2>
      </div>

      {/* Slider Container */}
      <motion.div 
        className="flex gap-8 px-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {/* Double the array for seamless infinite loop */}
        {[...reviews, ...reviews].map((review, index) => (
          <div 
            key={index} 
            className="min-w-[350px] md:min-w-[400px] p-8 rounded-3xl border border-gray-100 shadow-xl bg-white hover:border-[#d4af37] transition-colors"
          >
            <div className="flex gap-1 mb-6 text-[#d4af37]">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#d4af37" />)}
            </div>
            
            <p className="text-gray-600 mb-8 italic leading-relaxed text-lg">
              "{review.text}"
            </p>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-[#002060]">
                {review.name[0]}
              </div>
              <h4 className="font-bold text-lg" style={{ color: '#002060' }}>
                {review.name}
              </h4>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}