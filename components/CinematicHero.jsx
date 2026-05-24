"use client";

import { motion } from "framer-motion";

export default function CinematicHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] flex items-center justify-center">

      {/* GLOW */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-yellow-400/20 blur-[180px] rounded-full" />

      {/* FLOATING FOOD */}
      <motion.img
        animate={{
          y: [0, -30, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
        }}
        src="/food/burger.png"
        className="absolute top-32 left-10 w-40 md:w-60"
      />

      <motion.img
        animate={{
          y: [0, 30, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
        }}
        src="/food/momos.png"
        className="absolute bottom-24 right-10 w-40 md:w-60"
      />

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto pt-40">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="uppercase tracking-[8px] text-yellow-400 mb-8 text-sm md:text-base"
        >
          Kolkata’s Premium Food Experience
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-[120px] lg:text-[170px] font-black leading-[0.9] tracking-tight"
        >
          FIISHY
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-4xl text-zinc-300 mt-10 leading-relaxed"
        >
          Fish Fry. Momos. Combos.
          <br />
          Crafted for the next generation.
        </motion.h2>

        {/* CTA */}
        <div className="flex flex-wrap justify-center gap-5 mt-14">

          <button className="bg-yellow-400 text-black px-10 py-5 rounded-full font-black text-lg hover:scale-105 transition-all">
            Order Online
          </button>

          <button className="bg-white/5 backdrop-blur-xl border border-white/10 px-10 py-5 rounded-full text-lg hover:bg-yellow-400 hover:text-black transition-all">
            Explore Menu
          </button>

        </div>

      </div>

      {/* BOTTOM GRADIENT */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black to-transparent" />

    </section>
  );
}