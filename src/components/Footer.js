import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#001524] text-white pt-20 pb-10 px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        
        {/* Branding */}
        <div className="space-y-4">
          <h4 className="text-2xl font-black italic tracking-tighter">4 ROYALTEES</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Crafting premium custom apparel for the modern-day royalty. Elevate your wardrobe with our signature designs.
          </p>
        </div>

        {/* Links Columns */}
        {[
          { title: "COMPANY", links: ["About Us", "Careers", "Sustainability", "Press"] },
          { title: "SUPPORT", links: ["Contact Center", "Shipping Policy", "Track Order", "FAQ"] }
        ].map((section, idx) => (
          <div key={idx}>
            <h5 className="font-bold mb-6 uppercase tracking-[0.2em] text-xs text-[#d4af37]">{section.title}</h5>
            <ul className="space-y-4">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-[#d4af37] transition-colors duration-300 text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter/Social */}
        <div>
          <h5 className="font-bold mb-6 uppercase tracking-[0.2em] text-xs text-[#d4af37]">STAY CONNECTED</h5>
          <div className="flex gap-4">
            {[FaFacebook, FaInstagram, FaTwitter, FaEnvelope].map((Icon, i) => (
              <div key={i} className="p-3 bg-white/5 rounded-full hover:bg-[#d4af37] hover:text-[#001524] transition-all cursor-pointer">
                <Icon size={18} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-xs">© 2026 4 Royaltees. All Rights Reserved.</p>
        <div className="flex gap-8 text-xs text-gray-500">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}