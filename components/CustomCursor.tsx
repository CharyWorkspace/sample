import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over clickable elements
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Main gaming cursor - Sharp and precise */}
      <motion.div
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 9999,
          pointerEvents: 'none',
        }}
        className="mix-blend-difference"
      >
        {/* Gaming Crosshair Style */}
        <motion.div
          animate={{
            scale: isHovered ? 1.5 : 1,
            rotate: isHovered ? 45 : 0,
          }}
          className="relative flex items-center justify-center"
        >
            {/* Center Dot */}
            <div className="w-1.5 h-1.5 bg-white" />
            
            {/* Crosshair lines */}
            <div className="absolute w-6 h-[1px] bg-white/80" />
            <div className="absolute h-6 w-[1px] bg-white/80" />
            
            {/* Outer ring for hover effect */}
            <motion.div 
                animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1 : 0.5,
                    borderWidth: isHovered ? "1px" : "0px"
                }}
                className="absolute w-8 h-8 border border-white rounded-full"
            />
        </motion.div>
      </motion.div>
    </>
  );
};