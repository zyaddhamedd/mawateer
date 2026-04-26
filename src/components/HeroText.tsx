"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function HeroText() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const updateProgress = () => {
      const section = document.getElementById("hero-section");
      if (section) {
        const rect = section.getBoundingClientRect();
        const maxScroll = rect.height - window.innerHeight;
        const scrollDistance = -rect.top;
        
        let p = scrollDistance / maxScroll;
        p = Math.max(0, Math.min(1, p));
        progress.set(p);
      }
      requestAnimationFrame(updateProgress);
    };
    
    const rafId = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(rafId);
  }, [progress]);

  // Text fades slightly during animation, but remains readable
  const opacity = useTransform(progress, [0, 0.5, 1], [1, 0.4, 0.3]);
  const y = useTransform(progress, [0, 1], [0, -30]);

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 pointer-events-none flex flex-col justify-center items-end max-w-7xl mx-auto px-6 z-20">
      
      {/* 
        Container positioned to the right side explicitly. 
        In RTL layout, 'mr-0 ml-auto' pushes it to the right. 
      */}
      <div className="w-full md:w-[500px] mr-0 ml-auto mt-20 relative">
        
        {/* Subtle localized gradient behind text only */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60 blur-[60px] -z-10" />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[8px] rounded-3xl -z-10" />

        <div className="p-8 rounded-3xl border border-white/10 shadow-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
            dir="rtl"
          >
            <h1 className="text-5xl sm:text-7xl font-bold text-white tracking-tight leading-tight">
              قوة المياه تبدأ من <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">هنا</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed">
              مواتير وفلاتر بأعلى جودة للسوق المصري
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-5 pointer-events-auto mt-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            dir="rtl"
          >
            <button className="px-8 py-4 bg-blue-600 text-white rounded-full text-lg font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.8)] hover:bg-blue-500 hover:-translate-y-1">
              اطلب الآن
            </button>
            <button className="px-8 py-4 bg-transparent text-white rounded-full text-lg font-medium transition-all duration-300 border border-white/30 hover:border-white/60 hover:bg-white/5 hover:-translate-y-1 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]">
              تواصل واتساب
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
