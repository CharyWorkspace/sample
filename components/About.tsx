import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-24 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-block"
        >
          <span className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-sm font-medium tracking-wide uppercase mb-6 inline-block backdrop-blur-md">
            The Philosophy
          </span>
        </motion.div>

        <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto mb-12">
          "Design is not just what it looks like and feels like. Design is how it <span className="text-white/50 italic">works</span>."
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { label: "Experience", value: "8+ Years" },
            { label: "Projects", value: "150+" },
            { label: "Awards", value: "24" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors"
            >
              <h3 className="text-5xl font-bold mb-2">{stat.value}</h3>
              <p className="text-white/40 uppercase tracking-widest text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};