"use client";

import { motion } from "framer-motion";
import {
  Bike,
  Clock3,
  MapPin,
} from "lucide-react";

export default function DeliveryExperience() {
  return (
    <section className="bg-black py-32 px-6">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}
        <div>

          <p className="uppercase tracking-[6px] text-yellow-400 mb-6">
            Smart Delivery Experience
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Fastest Delivery.
            <br />
            Nearest Franchise.
          </h2>

          <p className="text-zinc-400 text-xl mt-10 leading-relaxed">
            Our smart location engine automatically connects customers
            with the nearest Fiishy franchise for blazing fast delivery.
          </p>

        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10"
        >

          <div className="space-y-8">

            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-yellow-400 text-black flex items-center justify-center">
                <MapPin />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  Live Location Detection
                </h3>

                <p className="text-zinc-400 mt-2">
                  Automatically detects your nearest store.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-yellow-400 text-black flex items-center justify-center">
                <Bike />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  Lightning Delivery
                </h3>

                <p className="text-zinc-400 mt-2">
                  Optimized routing for faster food delivery.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-yellow-400 text-black flex items-center justify-center">
                <Clock3 />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  Real-Time Tracking
                </h3>

                <p className="text-zinc-400 mt-2">
                  Track your order from kitchen to doorstep.
                </p>
              </div>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}