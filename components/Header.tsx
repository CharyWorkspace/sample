import React from 'react';
import { motion } from 'framer-motion';
import { Menu, Aperture } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center pointer-events-none"
    >
      <div className="pointer-events-auto">
         <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-3 shadow-lg shadow-black/20 hover:scale-105 transition-transform duration-300 cursor-pointer interactive">
            <Aperture className="text-white w-6 h-6 animate-spin-slow" />
            <span className="font-bold tracking-tight text-sm">OBSIDIAN</span>
         </div>
      </div>

      <div className="pointer-events-auto">
        <nav className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-3 shadow-lg shadow-black/20">
          <ul className="flex items-center gap-8 text-sm font-medium text-white/70">
            <li className="hover:text-white transition-colors cursor-pointer interactive">Work</li>
            <li className="hover:text-white transition-colors cursor-pointer interactive">About</li>
            <li className="hover:text-white transition-colors cursor-pointer interactive">Contact</li>
          </ul>
        </nav>
      </div>
      
      <div className="pointer-events-auto md:hidden">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-3 rounded-2xl interactive">
            <Menu className="w-6 h-6 text-white" />
          </div>
      </div>
    </motion.header>
  );
};