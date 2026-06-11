"use client";
import React, { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';
import { SketchPicker } from 'react-color';

export default function CustomStudio() {
  const canvasRef = useRef(null);
  const [text, setText] = useState("ROYAL DESIGN");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [currentColor, setCurrentColor] = useState('#002060');

  useEffect(() => {
    const canvas = new fabric.Canvas('shirt-canvas', {
      height: 350, width: 350, backgroundColor: '#ffffff'
    });

    fabric.Image.fromURL('/tshirt.webp', (img) => {
      img.scaleToWidth(250);
      canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas), {
        originX: 'center', originY: 'center',
        left: 175, top: 175
      });
    });

    const textObj = new fabric.IText("ROYAL DESIGN", {
      left: 175, top: 175, fontSize: 20, fill: '#002060', fontWeight: 'bold',
      originX: 'center', originY: 'center', name: 'design-text'
    });
    canvas.add(textObj);
    canvas.setActiveObject(textObj);
    canvasRef.current = canvas;

    return () => canvas.dispose();
  }, []);

  const updateObject = (type, value) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const obj = canvas.getObjects().find(o => o.name === 'design-text');
    if (obj) {
      if (type === 'text') obj.set('text', value);
      if (type === 'color') obj.set('fill', value);
      canvas.renderAll();
    }
  };

  return (
    <section className="py-24 px-8 bg-[#fdfaf5]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left: Branding */}
        <div className="space-y-6">
          <div className="inline-block px-4 py-1 bg-[#d4af37]/10 text-[#d4af37] font-bold rounded-lg tracking-widest text-xs uppercase">Premium Customizer</div>
          <h3 className="text-6xl font-black text-[#002060] leading-tight">DESIGN YOUR <br/><span className="text-[#d4af37]">LEGACY</span></h3>
          <p className="text-gray-600 text-lg max-w-md">Our high-fidelity studio allows you to preview, customize, and finalize your apparel in real-time with professional precision.</p>
        </div>

        {/* Right: Modern Editor Pane */}
        <div className="bg-white p-6 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] border border-gray-100">
          <div className="relative flex justify-center bg-gray-50 rounded-3xl p-6 overflow-hidden border border-gray-100 shadow-inner">
            <canvas id="shirt-canvas" className="rounded-2xl" />
            <div className="absolute top-6 right-6 flex flex-col gap-2">
              <button onClick={() => { const c = canvasRef.current; c.setZoom(c.getZoom() * 1.1); }} className="w-10 h-10 bg-white rounded-full shadow-lg text-lg font-bold">+</button>
              <button onClick={() => { const c = canvasRef.current; c.setZoom(c.getZoom() / 1.1); }} className="w-10 h-10 bg-white rounded-full shadow-lg text-lg font-bold">-</button>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2">Edit Text</label>
              <input 
                value={text} 
                onChange={(e) => { setText(e.target.value); updateObject('text', e.target.value); }}
                className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 outline-none focus:border-[#d4af37] transition-all"
              />
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowColorPicker(!showColorPicker)} className="flex-1 p-4 bg-[#002060] text-white rounded-2xl font-bold hover:bg-[#003070] transition-colors">
                {showColorPicker ? 'CLOSE COLOR' : 'PICK COLOR'}
              </button>
              <button onClick={() => {
                const data = canvasRef.current?.toDataURL({format: 'png', multiplier: 2});
                const a = document.createElement('a'); a.href = data; a.download = 'royal-design.png'; a.click();
              }} className="px-8 bg-[#d4af37] text-white rounded-2xl font-bold hover:bg-[#b8962f] transition-colors">
                DOWNLOAD
              </button>
            </div>

            {showColorPicker && (
              <div className="flex justify-center p-4 bg-gray-50 rounded-2xl border">
                <SketchPicker color={currentColor} onChange={(c) => { setCurrentColor(c.hex); updateObject('color', c.hex); }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}