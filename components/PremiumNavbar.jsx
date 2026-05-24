"use client";

import Link from "next/link";
import { ShoppingBag, Menu } from "lucide-react";
import { motion } from "framer-motion";

export default function PremiumNavbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50"
    >
      <div className="max-w-7xl mx-auto px-6 pt-5">

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full px-8 py-5 flex items-center justify-between">

          {/* LOGO */}
          <Link href="/">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-yellow-400">
              FIISHY
            </h1>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-10 text-sm uppercase tracking-[3px]">

            <Link
              href="/menu"
              className="hover:text-yellow-400 transition"
            >
              Menu
            </Link>

            <Link
              href="/franchise"
              className="hover:text-yellow-400 transition"
            >
              Franchise
            </Link>

            <Link
              href="/locations"
              className="hover:text-yellow-400 transition"
            >
              Locations
            </Link>

            <Link
              href="/about"
              className="hover:text-yellow-400 transition"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="hover:text-yellow-400 transition"
            >
              Contact
            </Link>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5">

            <button className="hidden md:flex bg-yellow-400 text-black px-6 py-3 rounded-full font-black hover:scale-105 transition-all">
              Order Now
            </button>

            <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
              <ShoppingBag />
            </button>

            <button className="lg:hidden w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <Menu />
            </button>

          </div>

        </div>

      </div>
    </motion.nav>
  );
}