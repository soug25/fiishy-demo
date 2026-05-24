"use client";

import { motion } from "framer-motion";

const dishes = [
  {
    name: "Classic Fish Fry",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    price: "₹249",
  },
  {
    name: "Cheesy Momos",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200&auto=format&fit=crop",
    price: "₹179",
  },
  {
    name: "Fiishy Combo Box",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    price: "₹399",
  },
];

export default function FeaturedDishes() {
  return (
    <section className="bg-black py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="mb-20">

          <p className="uppercase tracking-[6px] text-yellow-400 mb-6">
            Signature Collection
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Featured Dishes
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {dishes.map((dish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden backdrop-blur-xl"
            >

              <div className="overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-[350px] object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-8">

                <div className="flex justify-between items-center">

                  <div>
                    <h3 className="text-3xl font-black">
                      {dish.name}
                    </h3>

                    <p className="text-yellow-400 text-2xl mt-4 font-bold">
                      {dish.price}
                    </p>
                  </div>

                  <button className="bg-yellow-400 text-black px-5 py-3 rounded-full font-bold hover:scale-105 transition-all">
                    Add
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}