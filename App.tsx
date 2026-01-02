import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Hero } from './components/Hero';
import { InfinitePortfolio } from './components/InfinitePortfolio';
import { About } from './components/About';
import { Services } from './components/Services';
import { Header } from './components/Header';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-hidden">
      <CustomCursor />
      <Header />
      
      <main className="relative z-10">
        <Hero />
        <InfinitePortfolio />
        <Services />
        <About />
        <Footer />
      </main>

      {/* Background ambient light effects */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-white/5 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-white/5 rounded-full blur-[120px] mix-blend-screen animate-pulse delay-1000" />
      </div>
    </div>
  );
};

export default App;