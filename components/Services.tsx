import React from 'react';
import { motion } from 'framer-motion';
import { Layers, PenTool, Monitor, Smartphone } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: "UI/UX Design",
    description: "Creating intuitive, liquid user interfaces that feel natural and responsive.",
    icon: <Monitor className="w-8 h-8" />
  },
  {
    title: "Mobile Systems",
    description: "iOS & Android design systems scaling from 0 to 1 with native fluidity.",
    icon: <Smartphone className="w-8 h-8" />
  },
  {
    title: "Visual Identity",
    description: "Brand systems that cut through the noise with bold, minimalistic aesthetics.",
    icon: <Layers className="w-8 h-8" />
  },
  {
    title: "Interaction",
    description: "Micro-interactions and motion design that bring static pixels to life.",
    icon: <PenTool className="w-8 h-8" />
  }
];

export const Services: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-24 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="sticky top-32 h-fit">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            DIGITAL<br />
            <span className="text-white/40">CRAFTSMANSHIP</span>
          </h2>
          <p className="text-xl text-white/60 leading-relaxed max-w-md">
            I don't just design screens; I architect experiences. Merging technical precision with artistic intuition to build products that define categories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 interactive"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 rounded-full bg-white/5 group-hover:bg-white text-black group-hover:text-black transition-colors duration-300">
                  <div className="text-white group-hover:text-black transition-colors duration-300">
                     {service.icon}
                  </div>
                </div>
                <span className="text-white/20 text-4xl font-light group-hover:text-white/40 transition-colors">0{index + 1}</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-white/50 group-hover:text-white/80 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};