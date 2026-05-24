"use client";

import { motion } from "framer-motion";

export default function WhyFiishy() {
  return (
    <section className="bg-[#050505] py-32 px-6 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-yellow-400/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <p className="uppercase tracking-[6px] text-yellow-400 mb-6">
            Why People Love Fiishy
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Street Food
            <br />
            Reimagined.
          </h2>

          <p className="text-zinc-400 text-xl mt-10 leading-relaxed">
            Fiishy combines Kolkata’s legendary street food culture
            with premium modern experiences, lightning-fast delivery,
            and next-generation food branding.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >

          {[
            "Fresh Ingredients",
            "Premium Packaging",
            "Fast Delivery",
            "Store-Based Smart Routing",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-[30px] p-10 backdrop-blur-xl"
            >
              <h3 className="text-2xl font-bold leading-snug">
                {item}
              </h3>
            </div>
          ))}

        </motion.div>

      </div>

    </section>
  );
}