"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Bulk() {
  return (
    <section id="bulk" className="py-24 bg-slate-900/50 border-t border-b border-white/5 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="inline-block px-4 py-1.5 rounded-full border border-accent-500/30 bg-accent-900/40 text-accent-300 text-xs font-bold tracking-widest uppercase mb-4 backdrop-blur-sm">
                Bulk & Events
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                Complete event grocery <span className="text-accent-400">planning</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                For family functions, weddings, community programmes, and large gatherings, we arrange complete grocery requirements in one coordinated order so your cooking team can focus on preparation.
              </p>
            </div>

            <ul className="space-y-4">
              {[
                "Rice, pulses, ghee, oil, and spices in bulk quantities",
                "Branded masala combinations for biryani, qorma, and karahi",
                "Flexible packing: sacks, cartons, and retail packs as required",
                "Advance booking for weddings and major events"
              ].map((item, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 text-slate-200"
                >
                  <CheckCircle2 className="text-accent-500 shrink-0 mt-0.5" size={20} />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="pt-4">
              <a
                href="https://wa.me/923086798260"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-400 hover:to-accent-500 text-slate-900 px-8 py-4 rounded-full font-bold shadow-lg shadow-accent-600/20 transition-all hover:scale-105"
              >
                Discuss Requirements on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl glass-panel p-8 md:p-12 border border-brand-500/20 bg-brand-900/20 shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/20 rounded-full blur-3xl"></div>
            <h3 className="text-2xl font-bold mb-6 text-white">Why customers trust us</h3>
            <ul className="space-y-5">
              {[
                "Family-run store with personal attention to every order",
                "Quality-checked products and clear labelling",
                "Transparent weights and competitive prices",
                "Fast, organised service for all customers",
                "Guidance on what and how much to buy for events"
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-brand-400 font-bold">
                    {i + 1}
                  </div>
                  <p className="text-slate-300 pt-1">{item}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-4 rounded-xl bg-slate-900/50 border border-slate-700/50 text-center relative z-10">
              <p className="text-sm text-brand-200 uppercase tracking-widest font-bold mb-1">Our Principle</p>
              <p className="text-slate-100 font-medium italic">"Your trust is our responsibility."</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
