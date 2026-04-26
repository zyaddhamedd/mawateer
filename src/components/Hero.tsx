"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let currentFrame = 0;
    const totalFrames = 48;
    const images: HTMLImageElement[] = [];

    // INITIAL STATE: Lock page scroll
    document.body.style.overflow = "hidden";

    // Setup canvas resolution
    const setupCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(currentFrame);
    };

    // RENDER FUNCTION
    function renderFrame(index: number) {
      const img = images[Math.floor(index)];
      if (!img || !img.complete) return;
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      context!.drawImage(img, 0, 0, canvas!.width, canvas!.height);
    }

    // IMAGE LOADING
    for (let i = 1; i <= 48; i++) {
      const img = new Image();
      img.src = `/assets/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
      img.onload = () => {
        if (i === 1 && currentFrame === 0) {
          setupCanvas();
          renderFrame(0);
        }
      };
      images.push(img);
    }

    setupCanvas();
    window.addEventListener("resize", setupCanvas);

    // SCROLL CONTROL & FRAME CONTROL
    function handleWheel(e: WheelEvent) {
      if (currentFrame < totalFrames - 1) {
        e.preventDefault();

        const direction = Math.sign(e.deltaY);

        // advance slowly (smooth experience)
        currentFrame += direction * 2;

        currentFrame = Math.max(0, Math.min(currentFrame, totalFrames - 1));

        renderFrame(currentFrame);
      }

      // UNLOCK SCROLL
      if (currentFrame >= totalFrames - 1) {
        document.body.style.overflow = "auto";
      } else {
        // Ensure it locks again if they scroll up
        document.body.style.overflow = "hidden";
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", setupCanvas);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <section className="w-full bg-black h-screen">
      <canvas
        ref={canvasRef}
        className="sticky top-0 w-full h-[100vh]"
      />
    </section>
  );
}
