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
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer bg-neutral-900 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)]"
      >
        {/* Default Image */}
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          <Image
            src={category.image}
            alt={category.title}
            fill
            priority={index === 0}
            className="object-cover transition-opacity duration-500 opacity-100 group-hover:opacity-0"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        {/* Hover Image (Crossfade) */}
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          <Image
            src={category.hoverImage}
            alt={`${category.title} hover`}
            fill
            className="object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        {/* Blue Glow Overlay */}
        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors duration-500 pointer-events-none" />

        {/* Dark Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Text Content */}
        <div className="absolute bottom-0 left-0 p-8 w-full text-right" dir="rtl">
          <motion.h3 
            className="text-2xl md:text-3xl font-bold text-white mb-2 transform transition-transform duration-500 group-hover:-translate-y-1"
          >
            {category.title}
          </motion.h3>
          <p className="text-gray-300 text-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
            {category.subtitle}
          </p>
          
          {/* Hover Accent Line */}
          <div className="mt-4 w-0 group-hover:w-full h-1 bg-blue-500 transition-all duration-500 ease-in-out" />
        </div>
        
        {/* Subtle Shine Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-gradient-to-tr from-transparent via-white to-transparent -translate-x-full group-hover:translate-x-full duration-1000 transform" />
      </motion.div>
    </Link>
  );
}

