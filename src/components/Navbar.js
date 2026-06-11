"use client";
import React from 'react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black italic tracking-tighter" style={{ color: '#002060' }}>
            4 ROYALTEES
          </h1>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-8 font-bold text-[11px] tracking-[0.2em] text-[#1a2b48]">
          {['HOME', 'CUSTOM APPAREL', 'DESIGNS', 'ABOUT', 'CONTACT'].map((link) => (
            <a 
              key={link} 
              href="#" 
              className="relative group hover:text-[#d4af37] transition-colors"
            >
              {link}
              <span className="absolute -bottom-7 left-0 w-0 h-0.5 bg-[#d4af37] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <button 
            className="px-6 py-2.5 rounded-full font-bold text-xs tracking-widest text-white shadow-lg shadow-[#d4af37]/20 hover:shadow-[#d4af37]/40 hover:-translate-y-0.5 transition-all" 
            style={{ backgroundColor: '#d4af37' }}
          >
            CREATE DESIGN
          </button>
        </div>
      </div>
    </header>
  );
}