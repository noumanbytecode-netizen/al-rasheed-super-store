"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Box, Truck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900/40 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight"
          >
            A Quality-Focused <span className="text-brand-400 drop-shadow-md">Family Store</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Serving the community since <strong className="text-white">1979</strong> with reliable stock, fair prices, and exceptional service.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-slate-300 text-lg leading-relaxed glass-panel p-8 rounded-2xl border-l-[6px] border-l-brand-600"
          >
            <p>
              We started with a simple goal: make daily grocery shopping <strong className="text-white">easy, honest, and convenient</strong> for every household.
            </p>
            <p>
              Over time, our store has grown into a definitive one-stop solution for both daily groceries and bulk requirements for family events and functions, without ever losing the personal touch of a family business.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: ShieldCheck, title: "PFA Verified", col: "text-emerald-400", bg: "bg-emerald-400/10" },
              { icon: Users, title: "Family Owned", col: "text-accent-400", bg: "bg-accent-400/10" },
              { icon: Box, title: "Full Range", col: "text-blue-400", bg: "bg-blue-400/10" },
              { icon: Truck, title: "Bulk Support", col: "text-purple-400", bg: "bg-purple-400/10" },
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl glass-panel ${f.bg} border border-white/5`}
              >
                <f.icon size={40} className={`${f.col} mb-3`} />
                <span className="font-bold text-slate-200 text-center tracking-wide">{f.title}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
