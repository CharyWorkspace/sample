import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-24 pb-12 relative overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="z-10"
      >
        <h1 className="text-[12vw] leading-[0.9] font-bold tracking-tighter mix-blend-difference text-white">
          VISUAL
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/50 to-white/10">
            ALCHEMY
          </span>
        </h1>
      </motion.div>

      <div className="mt-12 md:mt-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="max-w-md"
        >
          <p className="text-xl md:text-2xl text-white/60 font-light leading-relaxed">
            Crafting liquid interfaces and digital experiences that blur the line between utility and art.
          </p>
        </motion.div>

        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 0.6 }}
          className="group interactive relative overflow-hidden rounded-full bg-white px-8 py-4 pr-12 text-black font-bold tracking-tight transition-all hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)]"
        >
          <span className="relative z-10 flex items-center gap-2">
            EXPLORE WORK
          </span>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black rounded-full flex items-center justify-center transition-transform group-hover:rotate-45">
             <ArrowDownRight className="text-white w-5 h-5" />
          </div>
        </motion.button>
      </div>

      {/* Decorative Glass Elements */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[5%] top-[20%] w-64 h-64 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-3xl rounded-[3rem] border border-white/10 z-0 pointer-events-none" 
      />
    </section>
  );
};