"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Users } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight"
          >
            Visit or <span className="text-brand-500">Call</span>
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Call for urgent items. WhatsApp for bulk and event orders.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-2xl glass-panel p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">AL-Rasheed Super Store</h3>
                <p className="text-accent-400 font-bold text-sm tracking-wide">SINCE 1979 • PFA VERIFIED</p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0 text-brand-400">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200">Location</h4>
                    <p className="text-slate-400 mt-1">Gulshan Colony, Street No. 2, Chak No. 8 N.B, Bhalwal, Sargodha</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0 text-brand-400">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200">Phones</h4>
                    <div className="mt-1 space-y-1">
                      <a href="tel:+923086798260" className="block text-brand-400 hover:text-brand-300 font-medium">+92 308 6798260</a>
                      <a href="tel:+923215223196" className="block text-brand-400 hover:text-brand-300 font-medium">+92 321 5223196</a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0 text-brand-400">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200">Proprietors</h4>
                    <p className="text-slate-400 mt-1">Faizan Rasheed & Imran Rasheed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-700/50">
              <a
                href="tel:+923086798260"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-500 to-brand-700 hover:scale-[1.02] text-white px-6 py-4 rounded-xl font-bold transition-transform shadow-lg shadow-brand-600/20 mb-4"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a
                href="https://wa.me/923086798260"
                target="_blank"
                rel="noopener"
                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:scale-[1.02] border border-slate-600 text-white px-6 py-4 rounded-xl font-bold transition-transform"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-3 rounded-2xl overflow-hidden glass-panel border border-slate-700/50 relative h-[400px] lg:h-auto"
          >
            <iframe
              src="https://www.google.com/maps?q=Gulshan%20Colony%20Bhalwal%20Sargodha&output=embed"
              className="absolute inset-0 w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 focus:grayscale-0 focus:opacity-100"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Google Map Location"
            ></iframe>
            
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-11/12 max-w-sm pointer-events-none">
              <a
                href="https://maps.app.goo.gl/E3cRmTxzeVfaHWPV8"
                target="_blank"
                rel="noopener"
                className="w-full flex items-center justify-center gap-2 bg-slate-900/90 backdrop-blur border border-brand-500/50 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-2xl pointer-events-auto"
              >
                <MapPin size={18} />
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
