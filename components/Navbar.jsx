"use client";

import { ShoppingCart, MapPin } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-lg border-b border-zinc-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
        <h1 className="text-3xl font-black text-yellow-400">
          FIISHY
        </h1>

        <div className="flex items-center gap-5">
          <button className="flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-full">
            <MapPin size={18} />
            Kolkata
          </button>

          <button>
            <ShoppingCart className="text-yellow-400" />
          </button>
        </div>
      </div>
    </nav>
  );
}