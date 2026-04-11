import React from 'react';

export const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 mix-blend-difference">
    <div className="text-2xl font-black font-display tracking-tighter text-white">
      LV<span className="text-[#ff6b6b]">.</span>
    </div>
    <div className="hidden md:flex gap-12 text-[10px] uppercase tracking-[0.3em] font-bold text-white/50">
      <a href="#work" className="hover:text-white transition-colors">Portfolio</a>
      <a href="#contact" className="hover:text-white transition-colors">Contact</a>
    </div>
  </nav>
);
