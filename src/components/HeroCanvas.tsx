"use client";

import { useEffect, useRef } from "react";

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const container = containerRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;

    const totalFrames = 48;
    const images: HTMLImageElement[] = [];

    // Preload frames
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/assets/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
      images.push(img);
    }

    let imgW = 0, imgH = 0, scale = 1, x = 0, y = 0;

    const updateDimensions = (img: HTMLImageElement) => {
      imgW = img.naturalWidth;
      imgH = img.naturalHeight;
      const clientW = canvas.clientWidth;
      const clientH = canvas.clientHeight;
      
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        // On mobile, prioritize seeing the whole motor
        scale = Math.min(clientW / imgW, clientH / imgH) * 0.9;
      } else {
        // On desktop, prioritize immersive cover
        scale = Math.max(clientW / imgW, clientH / imgH);
      }
      
      x = (clientW - imgW * scale) / 2;
      y = (clientH - imgH * scale) / 2;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "black";
      if (images[0]?.complete) updateDimensions(images[0]);
      lastRenderedIdx = -1;
    };

    let lastRenderedIdx = -1;
    const drawCover = (img: HTMLImageElement) => {
      if (imgW === 0) updateDimensions(img);
      ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      ctx.drawImage(img, x, y, imgW * scale, imgH * scale);
    };

    let currentFrame = 0, targetFrame = 0;
    let targetMouseX = 0, targetMouseY = 0, currentMouseX = 0, currentMouseY = 0;

    const render = () => {
      const idx = Math.max(0, Math.min(totalFrames - 1, Math.floor(currentFrame)));
      if (idx === lastRenderedIdx) return;
      const img = images[idx];
      if (img?.complete) {
        drawCover(img);
        lastRenderedIdx = idx;
      }
    };

    const onScroll = () => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      
      // Final touch: slow down at the end (90% -> 100%)
      if (progress > 0.9) {
        targetFrame = 0.9 * (totalFrames - 1) + (progress - 0.9) * 0.1 * (totalFrames - 1) * 10;
      } else {
        targetFrame = progress * (totalFrames - 1);
      }
      targetFrame = Math.min(totalFrames - 1, targetFrame);
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let rafId: number;
    const raf = () => {
      // Lerp logic
      if (Math.abs(targetFrame - currentFrame) < 0.001) currentFrame = targetFrame;
      else currentFrame += (targetFrame - currentFrame) * 0.04;

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      const progress = currentFrame / (totalFrames - 1);

      // 1. Headline & Subtext Animation (Opacity transitions 40% -> 100% with scroll)
      if (headlineRef.current) {
        const headlineOpacity = 0.4 + progress * 0.6;
        headlineRef.current.style.opacity = headlineOpacity.toString();
        headlineRef.current.style.transform = `translateY(${-progress * 30}px) scale(${1 + progress * 0.02})`;
      }

      if (subtextRef.current) {
        subtextRef.current.style.opacity = '1';
        subtextRef.current.style.transform = `translateY(${-progress * 15}px)`;
      }

      // 2. CTA Animation
      if (ctaRef.current) {
        ctaRef.current.style.opacity = Math.max(0, (progress - 0.6) * 2.5).toString();
        ctaRef.current.style.transform = `translateY(${20 - progress * 20}px)`;
      }

      // 3. Light Sweep
      if (sweepRef.current) {
        const sweepPos = progress * 150 - 25;
        sweepRef.current.style.background = `linear-gradient(135deg, rgba(255,255,255,0) ${sweepPos - 30}%, rgba(255,255,255,0.2) ${sweepPos}%, rgba(255,255,255,0) ${sweepPos + 30}%)`;
      }

      // 4. Motor Presentation (Scale & subtle rotation)
      const motorScale = 0.95 + progress * 0.1; // 0.95 -> 1.05
      const motorRot = currentMouseX * 1; // max 1 degree
      canvas.style.transform = `
        translate3d(${currentMouseX * 20}px, ${currentMouseY * 20}px, 0)
        rotateY(${currentMouseX * 2 + motorRot}deg)
        rotateX(${-currentMouseY * 2}deg)
        scale(${motorScale})
      `;

      render();
      rafId = requestAnimationFrame(raf);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    images[0].onload = () => { updateDimensions(images[0]); onScroll(); render(); };
    rafId = requestAnimationFrame(raf);
    document.body.style.overflow = "auto";

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative w-full bg-black" style={{ height: "600vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-black" style={{ perspective: "1500px" }}>
        
        {/* BACKGROUND LAYER (Behind Motor) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Subtle Radial Glow - Reduced blur */}
          <div ref={glowRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[80px]" />
          
          {/* Massive Background Text - Opacity controlled by scroll (40% -> 100%) */}
          <div ref={headlineRef} className="flex flex-col items-center justify-center h-full px-4">
            <h1 className="text-[14vw] md:text-[10vw] font-black text-white uppercase leading-[0.85] tracking-tighter text-center">
              ENGINEERED FOR<br />
              <span className="text-blue-600">POWER</span>
            </h1>
          </div>
        </div>

        {/* MOTOR LAYER (Middle) */}
        <canvas
          ref={canvasRef}
          className="absolute z-10 block w-full h-full mix-blend-lighten will-change-transform"
          style={{ filter: "contrast(1.2) brightness(1.1) saturate(1.1)" }}
        />

        {/* FOREGROUND LAYER (Front of Motor) */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-6">
          {/* Controlled dark overlay for readability instead of heavy blur */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 -z-10" />
          
          <div className="mt-[50vh] md:mt-80 flex flex-col items-center text-center">
             <p ref={subtextRef} className="text-white text-base md:text-3xl font-bold tracking-tight mb-8 drop-shadow-lg max-w-sm md:max-w-none">
               مصمم للأداء. مبني للقوة.
             </p>
             
             {/* CTA BUTTON */}
             <div ref={ctaRef} className="opacity-0 pointer-events-auto">
               <button className="relative group px-12 py-5 bg-blue-600 text-white text-xl font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] active:scale-95">
                 <span className="relative z-10">اطلب الآن</span>
                 <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                 {/* Subtle Pulse */}
                 <div className="absolute inset-0 rounded-full border-2 border-blue-400/20 animate-ping" />
               </button>
             </div>
          </div>
        </div>

        {/* OVERLAYS */}
        <div ref={sweepRef} className="absolute inset-0 z-30 pointer-events-none mix-blend-overlay" />
        <div className="absolute inset-0 z-40 pointer-events-none bg-[radial-gradient(circle,rgba(0,0,0,0)_60%,rgba(0,0,0,0.6)_100%)]" />
        <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black via-black/40 to-transparent z-50 pointer-events-none" />
      </div>
    </section>
  );
}
