"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isClient, setIsClient] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(0, { damping: 25, stiffness: 120, mass: 0.5 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 120, mass: 0.5 });
  
  const outerX = useSpring(0, { damping: 20, stiffness: 100, mass: 0.8 });
  const outerY = useSpring(0, { damping: 20, stiffness: 100, mass: 0.8 });

  useEffect(() => {
    // Detect touch device
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    setIsClient(true);
    
    // Set initial position to center before mouse move
    cursorX.set(window.innerWidth / 2);
    cursorY.set(window.innerHeight / 2);
    outerX.set(window.innerWidth / 2);
    outerY.set(window.innerHeight / 2);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 4); // Center the 8x8 dot
      cursorY.set(e.clientY - 4);
      
      outerX.set(e.clientX - 20); // Center the 40x40 circle
      outerY.set(e.clientY - 20);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "a" ||
        target.closest("button") ||
        target.closest("a")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []); // Motion values are stable, so we only need to run this once on mount

  if (!isClient) return null;

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-blue-400 rounded-full pointer-events-none z-[100] mix-blend-screen"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
      
      {/* Outer Circle (Ripple/Glow effect) */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-blue-400/50 rounded-full pointer-events-none z-[99] flex items-center justify-center bg-blue-500/10 backdrop-blur-[1px]"
        style={{
          x: outerX,
          y: outerY,
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? "rgba(59, 130, 246, 0.2)" : "rgba(59, 130, 246, 0.05)",
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
