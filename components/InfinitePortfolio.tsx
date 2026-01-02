import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useAnimationFrame } from 'framer-motion';
import { Project } from '../types';

const projects: Project[] = [
  { id: 1, title: "Nebula OS", category: "UI/UX System", image: "https://picsum.photos/800/600?random=1" },
  { id: 2, title: "Apex Finance", category: "Fintech App", image: "https://picsum.photos/800/600?random=2" },
  { id: 3, title: "Void Walker", category: "Game Interface", image: "https://picsum.photos/800/600?random=3" },
  { id: 4, title: "Lumina", category: "Smart Home", image: "https://picsum.photos/800/600?random=4" },
  { id: 5, title: "Zenith", category: "Fashion E-comm", image: "https://picsum.photos/800/600?random=5" },
  { id: 6, title: "Echo", category: "Audio Platform", image: "https://picsum.photos/800/600?random=6" },
];

interface ParallaxTextProps {
  children: React.ReactNode;
  baseVelocity?: number;
}

const ParallaxText = ({ children, baseVelocity = 100 }: ParallaxTextProps) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useSpring(scrollY, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(scrollVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Dynamic speed based on scroll velocity
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
    
    // Loop
    if (baseX.get() <= -50) {
        baseX.set(0);
    } else if (baseX.get() >= 0) {
        baseX.set(-50);
    }
  });

  return (
    <div className="overflow-hidden m-0 whitespace-nowrap flex flex-nowrap">
      <motion.div className="flex flex-nowrap gap-8" style={{ x }}>
        {children}
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  );
};

export const InfinitePortfolio: React.FC = () => {
  return (
    <section className="py-24 relative z-10 bg-black/50 backdrop-blur-sm border-y border-white/5">
      <div className="mb-12 px-6 md:px-24">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">SELECTED WORKS</h2>
        <div className="h-1 w-24 bg-white rounded-full"></div>
      </div>

      <div className="flex flex-col gap-12 rotate-[-2deg] scale-110">
        {/* Row 1 - Left to Right */}
        <ParallaxText baseVelocity={-2.5}>
          {projects.map((project) => (
            <ProjectCard key={`row1-${project.id}`} project={project} />
          ))}
        </ParallaxText>

        {/* Row 2 - Right to Left */}
        <ParallaxText baseVelocity={2.5}>
          {projects.map((project) => (
            <ProjectCard key={`row2-${project.id}`} project={project} />
          ))}
        </ParallaxText>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="relative group w-[400px] h-[280px] md:w-[600px] md:h-[400px] flex-shrink-0 mx-4 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md interactive cursor-none">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex flex-col justify-end p-8">
        <h3 className="text-3xl font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{project.title}</h3>
        <p className="text-white/60 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{project.category}</p>
      </div>
      
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
      />
      
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay pointer-events-none" />
    </div>
  );
};