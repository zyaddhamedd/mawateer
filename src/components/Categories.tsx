"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { categories, Category } from "@/data/products";

export default function Categories() {
  return (
    <section id="categories" className="py-24 bg-black relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            حلول متكاملة لكل احتياج
          </h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <CategoryCard key={cat.slug} category={cat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}



function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <Link href={`/category/${category.slug}`}>
      <motion.div
        initial="initial"
        whileHover="hover"
        whileTap="hover"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="relative h-[450px] rounded-3xl overflow-hidden cursor-pointer bg-neutral-900 shadow-2xl transition-all duration-500"
      >
        {/* Default Image */}
        <motion.div 
          variants={{
            initial: { scale: 1, opacity: 1 },
            hover: { scale: 1.05, opacity: 0 }
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={category.image}
            alt={category.title}
            fill
            priority={index === 0}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </motion.div>
 
        {/* Hover Image (Crossfade) */}
        <motion.div 
          variants={{
            initial: { scale: 1, opacity: 0 },
            hover: { scale: 1.05, opacity: 1 }
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={category.hoverImage}
            alt={`${category.title} hover`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </motion.div>
 
        {/* Blue Glow Overlay */}
        <motion.div 
          variants={{
            initial: { backgroundColor: "rgba(37, 99, 235, 0)" },
            hover: { backgroundColor: "rgba(37, 99, 235, 0.1)" }
          }}
          className="absolute inset-0 transition-colors duration-500 pointer-events-none" 
        />
 
        {/* Dark Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
 
        {/* Text Content */}
        <div className="absolute bottom-0 left-0 p-8 w-full text-right" dir="rtl">
          <motion.h3 
            variants={{
              initial: { y: 0 },
              hover: { y: -4 }
            }}
            className="text-2xl md:text-3xl font-bold text-white mb-2 transition-transform duration-500"
          >
            {category.title}
          </motion.h3>
          <motion.p 
            variants={{
              initial: { opacity: 0, y: 16 },
              hover: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-300 text-lg transition-all duration-500"
          >
            {category.subtitle}
          </motion.p>
          
          {/* Hover Accent Line */}
          <motion.div 
            variants={{
              initial: { width: 0 },
              hover: { width: "100%" }
            }}
            transition={{ duration: 0.5 }}
            className="mt-4 h-1 bg-blue-500" 
          />
        </div>
        
        {/* Subtle Shine Effect */}
        <motion.div 
          variants={{
            initial: { x: "-100%", opacity: 0 },
            hover: { x: "100%", opacity: 0.2 }
          }}
          transition={{ duration: 1 }}
          className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white to-transparent transform" 
        />
      </motion.div>
    </Link>
  );
}

