"use client";

import { motion } from "framer-motion";
import { Diamond, Leaf, ShieldCheck, Users } from "lucide-react";

const amenities = [
  {
    icon: <Diamond className="w-8 h-8 md:w-12 md:h-12 text-accent" strokeWidth={1} />,
    title: "Uncompromising Luxury",
    desc: "Bespoke interiors with world-class materials and elite craftsmanship.",
  },
  {
    icon: <Leaf className="w-8 h-8 md:w-12 md:h-12 text-accent" strokeWidth={1} />,
    title: "Eco Sustainability",
    desc: "Gold-rated green buildings ensuring a harmonious balance with nature.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 md:w-12 md:h-12 text-accent" strokeWidth={1} />,
    title: "Smart Security",
    desc: "Multi-tier security systems integrated seamlessly for peace of mind.",
  },
  {
    icon: <Users className="w-8 h-8 md:w-12 md:h-12 text-accent" strokeWidth={1} />,
    title: "Elite Community",
    desc: "Curated neighborhoods designed for the most discerning individuals.",
  },
];

export default function Amenities() {
  return (
    <section className="bg-[#0f0f0f] text-white py-32 px-6 lg:px-12 border-t border-white/5" id="amenities">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {amenities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group"
            >
              <div className="mb-8 transform group-hover:scale-110 transition-transform duration-500 origin-left">
                {item.icon}
              </div>
              <h3 className="text-xl font-playfair font-semibold mb-4 text-white">
                {item.title}
              </h3>
              <p className="text-gray-400 font-sans font-light leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
