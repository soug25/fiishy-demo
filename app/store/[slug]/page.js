"use client";

import { motion } from "framer-motion";
import {
  Clock3,
  MapPin,
  Star,
  ShoppingCart,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Signature Fish Fry",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Cheesy Fried Momos",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Fiishy Mega Combo",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function StorePage({ params }) {
  const slug = params.slug;

  return (
    <main className="bg-black min-h-screen text-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative h-[70vh] flex items-center">

        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop"
          alt="Store Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="uppercase tracking-[8px] text-yellow-400"
          >
            Premium Franchise Store
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-black mt-5 capitalize"
          >
            {slug}
          </motion.h1>

          <div className="flex flex-wrap items-center gap-6 mt-8 text-zinc-300">

            <div className="flex items-center gap-2">
              <Star className="text-yellow-400" />
              4.9 Rating
            </div>

            <div className="flex items-center gap-2">
              <Clock3 className="text-yellow-400" />
              25 mins delivery
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="text-yellow-400" />
              Kolkata
            </div>

          </div>

        </div>
      </section>

      {/* MENU SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex justify-between items-center mb-16">

          <div>
            <p className="uppercase tracking-[6px] text-yellow-400 mb-4">
              Store Specials
            </p>

            <h2 className="text-5xl md:text-7xl font-black">
              Signature Menu
            </h2>
          </div>

          <button className="hidden md:flex items-center gap-3 bg-yellow-400 text-black px-8 py-4 rounded-full font-black hover:scale-105 transition-all">
            <ShoppingCart />
            View Cart
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden backdrop-blur-xl"
            >

              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[320px] object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-8">

                <h3 className="text-3xl font-black">
                  {product.name}
                </h3>

                <div className="flex justify-between items-center mt-8">

                  <p className="text-3xl text-yellow-400 font-black">
                    ₹{product.price}
                  </p>

                  <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition-all">
                    Add
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* DELIVERY EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-[50px] p-12 md:p-20 text-black relative overflow-hidden">

          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/20 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl">

            <p className="uppercase tracking-[6px] mb-5 font-bold">
              Delivery Experience
            </p>

            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              Hot & Fresh.
              <br />
              Delivered in Minutes.
            </h2>

            <p className="mt-8 text-xl font-medium">
              Real-time tracking, nearest franchise allocation,
              and lightning fast delivery experience across Kolkata.
            </p>

            <button className="mt-10 bg-black text-white px-10 py-5 rounded-full font-black hover:scale-105 transition-all">
              Track Order
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}
