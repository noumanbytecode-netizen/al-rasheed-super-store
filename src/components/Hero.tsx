"use client";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 md:order-1"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-900/40 text-brand-100 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              Since 1979 • PFA Verified
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-8 text-white drop-shadow-md">
              Fresh & Premium Groceries for <br className="hidden md:block" />
              <span className="text-accent-400">Every Home & Event.</span>
            </h1>
            <p className="text-lg text-slate-300 font-light max-w-xl mb-10 leading-relaxed border-l-4 border-accent-500 pl-5 py-3 bg-slate-900/50 rounded-r-xl">
              Family-run since 1979 in Bhalwal. We offer top-tier daily household essentials including 
              <strong className="text-white font-medium"> premium rice, pulses, fresh spices, tea, ghee, and soaps</strong>, 
              alongside complete bulk event grocery planning.
              <strong className="text-accent-400 block mt-3 text-lg font-semibold tracking-wide">Quality is our ultimate priority.</strong>
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+923086798260"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-600 hover:to-brand-800 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-brand-600/30 transition-all hover:scale-105"
              >
                <Phone size={20} />
                Call for Quick Order
              </a>
              <a
                href="https://wa.me/923086798260"
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-2 bg-slate-800 border border-slate-700 hover:border-accent-500 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105"
              >
                <MessageCircle size={20} className="text-accent-400" />
                WhatsApp Bulk Order
              </a>
            </div>
          </motion.div>

          {/* Image & Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex justify-center items-center h-full min-h-[400px] order-1 md:order-2"
          >
            {/* Professional Ring Spin */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-[320px] md:w-[420px] h-[320px] md:h-[420px] border border-dashed border-brand-500/40 rounded-full"
            ></motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="absolute w-[260px] md:w-[340px] h-[260px] md:h-[340px] border border-accent-500/30 rounded-full"
            ></motion.div>

            {/* Main Portrait */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-br from-brand-600 to-slate-900 shadow-2xl shadow-brand-900 z-10">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-900 relative bg-black">
                <Image
                  src="/father-portrait.png"
                  alt="Respected elder of AL-Rasheed Super Store family"
                  fill
                  priority
                  className="object-contain" // Preserves exact proportions from original site
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
