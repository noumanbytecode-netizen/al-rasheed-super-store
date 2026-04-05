"use client";
import { motion } from "framer-motion";
import { Wheat, Bean, Coffee, Droplet, Candy, ShoppingBasket } from "lucide-react";

export default function Products() {
  const categories = [
    { title: "Rice & Staples", icon: Wheat, desc: "Super Kernel, Steam, Sella, and standard grains.", col: "from-amber-600 to-amber-800" },
    { title: "Pulses & Lentils", icon: Bean, desc: "Masoor, Mash, Moong, and Chana tightly packed.", col: "from-emerald-600 to-emerald-800" },
    { title: "Masala & Spices", icon: ShoppingBasket, desc: "National masala assortments and whole spices.", col: "from-red-600 to-red-800" },
    { title: "Hot Beverages", icon: Coffee, desc: "Premium teas, milk powder, and coffees.", col: "from-orange-600 to-orange-800" },
    { title: "Soaps & Detergents", icon: Droplet, desc: "Top brands for hand, dish, and clothing washing.", col: "from-cyan-600 to-cyan-800" },
    { title: "Snacks & Treats", icon: Candy, desc: "Biscuits, toffees, and family confectionery.", col: "from-pink-600 to-pink-800" }
  ];

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight"
          >
            Premium <span className="text-brand-500">Selection</span>
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Every product reflects our commitment to bringing only the best into your home. Carefully sourced and neatly shelved.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl p-8 bg-slate-800/80 border border-slate-700 shadow-xl transition-all"
            >
              <div className={`absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r ${c.col}`}></div>
              
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br ${c.col} shadow-lg shadow-black/50 text-white`}>
                <c.icon size={28} />
              </div>
              
              <h3 className="text-xl font-bold text-slate-100 mb-2">{c.title}</h3>
              <p className="text-slate-400 font-medium">{c.desc}</p>
              
              <div className="mt-8 relative overflow-hidden w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center group-hover:bg-brand-500 transition-colors text-white border border-slate-700 group-hover:border-brand-500">
                <span className="font-bold relative z-10">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
