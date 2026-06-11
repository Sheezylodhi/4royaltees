import React from 'react';

export default function FeaturedCollections() {
  const products = [
    { name: "ROYAL FAMILY SET", desc: "Premium Matching Cotton", price: "$16.99", color: "bg-blue-50" },
    { name: "QUEEN'S CROWN HOODIE", desc: "Heavyweight Fleece", price: "$18.90", color: "bg-amber-50" },
    { name: "KING'S SHIELD TEE", desc: "Signature Fit", price: "$16.90", color: "bg-slate-50" },
    { name: "CUSTOM BRIDAL APPAREL", desc: "Limited Edition", price: "$19.90", color: "bg-rose-50" }
  ];

  return (
    <section className="py-24 px-16 bg-[#fdfaf5]">
      {/* Title with decorative element */}
      <div className="text-center mb-16">
        <h3 className="text-5xl font-serif font-black tracking-tight" style={{ color: '#002060' }}>
          FEATURED COLLECTIONS
        </h3>
        <div className="w-24 h-1.5 bg-[#d4af37] mx-auto mt-4 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <div 
            key={index} 
            className="group relative bg-white p-2 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-2"
          >
            {/* Image Container with overlay */}
            <div className={`relative h-80 rounded-2xl overflow-hidden ${product.color} mb-6`}>
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              {/* Badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-[#002060]">
                NEW ARRIVAL
              </div>
            </div>
            
            {/* Content */}
            <div className="px-4 pb-4">
              <h4 className="font-serif font-bold text-xl mb-1 truncate" style={{ color: '#002060' }}>{product.name}</h4>
              <p className="text-sm text-gray-400 mb-4 font-medium">{product.desc}</p>
              
              <div className="flex items-center justify-between">
                <p className="font-black text-xl" style={{ color: '#d4af37' }}>{product.price}</p>
                <button 
                  className="px-5 py-2.5 rounded-full font-bold text-sm bg-gray-900 text-white hover:bg-[#002060] transition-colors"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}