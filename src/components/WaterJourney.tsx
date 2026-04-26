"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, ShieldCheck, Drill, Droplets } from "lucide-react";

const steps = [
  {
    title: "الاستشارة التقنية",
    description: "نبدأ بفهم احتياجاتك بدقة لضمان اختيار الموتور الأنسب لمنزلك.",
    icon: MessageSquare,
    color: "from-blue-600 to-blue-400",
  },
  {
    title: "اختيار الحل الأمثل",
    description: "نقدم لك أفضل الماركات العالمية التي تجمع بين العمر الطويل وكفاءة الطاقة.",
    icon: ShieldCheck,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "التركيب الاحترافي",
    description: "فريقنا المتخصص يضمن لك تركيباً آمناً وفعالاً وفق أعلى المعايير.",
    icon: Drill,
    color: "from-blue-700 to-blue-500",
  },
  {
    title: "تدفق لا ينقطع",
    description: "استمتع بمياه قوية وضغط ثابت مع دعم فني متاح لك دائماً.",
    icon: Droplets,
    color: "from-blue-400 to-cyan-300",
  },
];

export default function WaterJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Extremely short height for instant one-scroll-per-step behavior
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Very aggressive stepped mapping:
  // 0.0 - 0.15 -> Step 1
  // 0.15 - 0.35 -> Snap to Step 2
  // 0.35 - 0.6 -> Step 2
  // 0.6 - 0.8 -> Snap to Step 3
  // 0.8 - 0.9 -> Step 3
  // 0.9 - 1.0 -> Snap to Step 4
  const xTransform = useTransform(
    scrollYProgress, 
    [0, 0.15, 0.25, 0.45, 0.55, 0.75, 0.85, 1], 
    ["0%", "0%", "-100%", "-100%", "-200%", "-200%", "-300%", "-300%"]
  );
  
  // Ultra-fast "Magnetic" Snap Spring
  const springX = useSpring(xTransform, { 
    stiffness: 800, 
    damping: 60, 
    mass: 1,
    restDelta: 0.001 
  });

  return (
    <section ref={containerRef} className="relative h-auto md:h-[150vh] bg-black z-50 overflow-visible">
      <div className="relative md:sticky top-0 h-auto md:h-screen w-full overflow-hidden flex items-center bg-black py-20 md:py-0">
        
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-30 grayscale-[0.2] contrast-[1.1]"
          >
            <source src="/assets/-3-.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        {/* Desktop Horizontal Container */}
        <div className="hidden md:block w-full h-full" dir="ltr">
          <motion.div 
            style={{ x: springX }} 
            className="flex h-full w-[400%]"
          >
            {steps.map((step, index) => (
              <div key={index} className="w-screen h-full flex-shrink-0 flex items-center justify-center p-6">
                 <div className="w-full max-w-xl bg-neutral-900/90 border border-white/10 p-10 md:p-14 rounded-[3rem] shadow-2xl relative" dir="rtl">
                    <div className="flex flex-col md:flex-row-reverse items-center md:items-start gap-10">
                      <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                        <step.icon className="w-12 h-12 text-white" />
                      </div>
                      <div className="text-center md:text-right">
                         <div className="text-blue-500 font-mono text-sm uppercase tracking-widest mb-3">المرحلة 0{index + 1}</div>
                         <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">{step.title}</h3>
                         <p className="text-gray-300 text-xl md:text-2xl leading-relaxed font-light">{step.description}</p>
                      </div>
                    </div>
                 </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Vertical Container */}
        <div className="md:hidden w-full px-6 py-20 overflow-y-auto no-scrollbar">
          <div className="flex flex-col gap-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full bg-neutral-900/90 border border-white/10 p-8 rounded-[2.5rem] shadow-xl" 
                dir="rtl"
              >
                <div className="flex flex-col items-center gap-6">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2">المرحلة 0{index + 1}</div>
                    <h3 className="text-3xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-gray-400 text-lg leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Global Progress Line */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-1.5 bg-white/5 rounded-full overflow-hidden z-50 backdrop-blur-md">
          <motion.div 
            style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
            className="w-full h-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)]"
          />
        </div>

      </div>
    </section>
  );
}
