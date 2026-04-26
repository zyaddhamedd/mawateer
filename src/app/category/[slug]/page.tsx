"use client";

import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products, categories } from "@/data/products";
import { ArrowLeft, ShoppingCart, Zap, ShieldCheck, Star } from "lucide-react";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const category = categories.find((c) => c.slug === slug);
  const filteredProducts = products.filter((p) => p.categorySlug === slug);

  if (!category) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-bold mb-4">الفئة غير موجودة</h1>
        <Link href="/" className="text-blue-500 hover:underline">العودة للرئيسية</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white pb-20">
      {/* Header Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <Image
          src={category.image}
          alt={category.title}
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Back Button - Optimized for instant click */}
            <div className="relative z-[999] mb-8">
              <Link 
                href="/#categories" 
                className="inline-flex items-center gap-3 text-blue-400 hover:text-white transition-colors duration-150 group px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-blue-600 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] pointer-events-auto cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 transition-transform duration-150 group-hover:-translate-x-2" />
                <span className="font-bold text-sm tracking-wide">العودة للرئيسية</span>
              </Link>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold mb-4 tracking-tight">{category.title}</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">{category.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
              dir="rtl"
            >
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-40 bg-white/5 rounded-3xl border border-white/10"
            >
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="w-10 h-10 text-gray-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">لا توجد منتجات حالياً</h2>
              <p className="text-gray-400">نحن نعمل على إضافة المزيد من المنتجات قريباً.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}



function ProductCard({ product, index }: { product: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -12, scale: 1.02 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative bg-neutral-900/40 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-700 hover:shadow-[0_40px_100px_rgba(59,130,246,0.25)]"
    >
      {/* Animated Glowing Border (Visible on Hover) */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-blue-400/20" />
        <div className="absolute -inset-[2px] bg-gradient-to-r from-blue-600 to-cyan-400 blur-sm -z-10 opacity-20" />
      </div>

      {/* Floating Badge */}
      <div className="absolute top-6 right-6 z-20">
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 + index * 0.1 }}
          className="px-5 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-tighter rounded-full shadow-[0_10px_20px_rgba(37,99,235,0.4)] flex items-center gap-2 border border-white/20"
        >
          <Star className="w-3 h-3 fill-white" />
          <span>إصدار بريميوم</span>
        </motion.div>
      </div>

      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-gradient-to-b from-blue-500/5 to-transparent">
        <motion.div 
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-full h-full p-10 flex items-center justify-center"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          />
        </motion.div>
        
        {/* Dynamic Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      </div>
      
      <div className="p-8 pt-2 relative z-10">
        {/* Category & Tags */}
        <div className="flex gap-2 mb-5">
          <span className="px-3 py-1 bg-blue-500/10 rounded-lg text-[10px] font-bold text-blue-400 uppercase tracking-widest border border-blue-500/20">صناعة أصلية</span>
          <span className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-bold text-gray-400 uppercase tracking-widest border border-white/10">كفاءة +++A</span>
        </div>

        {/* Title & Price */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-all duration-500 leading-tight">
            {product.name}
          </h3>
          <div className="flex items-center gap-3">
             <span className="text-3xl font-black text-white">
               {product.price}
             </span>
             <span className="text-sm text-gray-500 line-through decoration-blue-500/50">
               {parseInt(product.price.replace(/[^\d]/g, '')) + 1000} ج.م
             </span>
          </div>
        </div>

        {/* Technical Highlights */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="flex items-center gap-2.5 px-4 py-3 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all duration-300">
            <Zap className="w-4 h-4 text-blue-500" />
            <span className="text-[11px] text-gray-300 font-semibold tracking-wide">أداء توربو</span>
          </div>
          <div className="flex items-center gap-2.5 px-4 py-3 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all duration-300">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            <span className="text-[11px] text-gray-300 font-semibold tracking-wide">ضمان ذهبي</span>
          </div>
        </div>
        
        {/* Premium Action Button */}
        <button className="relative w-full h-16 group/btn overflow-hidden rounded-2xl flex items-center justify-center gap-3 bg-blue-600 text-white font-bold text-lg shadow-[0_15px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.5)] active:scale-95 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
          <span className="relative z-10">اطلب الآن - توصيل مجاني</span>
          <ShoppingCart className="relative z-10 w-6 h-6 transition-transform group-hover/btn:translate-x-2 group-hover/btn:scale-110" />
          
          {/* Shine effect on button */}
          <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </button>
      </div>
    </motion.div>
  );
}
