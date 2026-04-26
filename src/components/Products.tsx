"use client";

import { motion, Variants } from "framer-motion";
import { categories } from "@/data/products";
import Link from "next/link";
import { Waves, Droplet, Settings } from "lucide-react";

import React from "react";

const icons: { [key: string]: React.ElementType } = {
  "water-pumps": Waves,
  "filters": Droplet,
  "spare-parts": Settings,
};

const colors: { [key: string]: string } = {
  "water-pumps": "from-blue-600 to-blue-400",
  "filters": "from-cyan-500 to-blue-300",
  "spare-parts": "from-slate-600 to-slate-400",
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Products() {
  return (
    <section id="products" className="py-32 bg-black text-white relative z-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-blue-900 to-transparent opacity-50" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight" dir="rtl">
            منتجاتنا
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" dir="rtl">
            نقدم مجموعة متكاملة من الحلول المائية التي تلبي احتياجاتك بأعلى معايير الجودة العالمية
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          dir="rtl"
        >
          {categories.map((category) => {
            const Icon = icons[category.slug] || Settings;
            const color = colors[category.slug] || "from-blue-600 to-blue-400";
            
            return (
              <Link href={`/category/${category.slug}`} key={category.slug}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative rounded-3xl bg-white/[0.03] border border-white/10 p-8 overflow-hidden backdrop-blur-sm transition-all duration-500 hover:bg-white/[0.05] hover:border-white/20 h-full"
                >
                  {/* Glow Effect on Hover */}
                  <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center bg-gradient-to-br ${color} bg-opacity-20 backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.2)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all duration-500`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-blue-400 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {category.description}
                  </p>
                  
                  <div className="mt-8 flex items-center text-blue-400 font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>اكتشف المزيد</span>
                    <svg className="w-5 h-5 mr-2 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

