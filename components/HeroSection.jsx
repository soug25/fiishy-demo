"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
      
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-black leading-tight"
      >
        Fresh Fish.
        <br />
        Hot Momos.
        <br />
        Delivered Fast.
      </motion.h1>

      <p className="text-zinc-400 text-xl mt-8 max-w-2xl">
        Your nearest Fiishy franchise is ready to serve delicious food instantly.
      </p>

      <div className="flex flex-wrap justify-center gap-5 mt-10">
        <button className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition">
          Order Now
        </button>

        <button className="border border-yellow-400 px-8 py-4 rounded-full hover:bg-yellow-400 hover:text-black transition">
          WhatsApp Order
        </button>
      </div>
    </section>
  );
}