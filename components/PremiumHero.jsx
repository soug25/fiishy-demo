"use client";

import { motion } from "framer-motion";

export default function PremiumHero() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute w-[700px] h-[700px] bg-yellow-400/20 blur-[150px] rounded-full top-[-200px]" />

      {/* Floating Food */}
      <motion.img
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        src="/food/burger.png"
        className="absolute top-24 left-10 w-40 md:w-56"
      />

      <motion.img
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        src="/food/momos.png"
        className="absolute bottom-20 right-10 w-40 md:w-56"
      />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="uppercase tracking-[8px] text-yellow-400 mb-6"
        >
          Kolkata’s Premium Fish & Momo Brand
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl lg:text-[140px] font-black leading-none"
        >
          FIISHY
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-4xl text-zinc-300 mt-8"
        >
          Fish Fry. Momos. Combos.
          <br />
          Delivered with attitude.
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-5 mt-12">

          <button className="bg-yellow-400 text-black px-10 py-5 rounded-full text-lg font-black hover:scale-105 transition-all">
            Order Now
          </button>

          <button className="border border-zinc-700 bg-white/5 backdrop-blur-xl px-10 py-5 rounded-full text-lg hover:bg-yellow-400 hover:text-black transition-all">
            Explore Menu
          </button>

        </div>

      </div>
    </section>
  );
}