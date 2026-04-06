"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-white text-black py-40 px-6 lg:px-12 flex items-center justify-center min-h-[80vh] relative" id="about">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-black/50 uppercase tracking-widest text-sm font-semibold mb-8 block">
            The Legacy
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold leading-tight">
            Creating <span className="italic font-light">world-class</span> spaces for over decades
          </h2>
          <div className="w-24 h-[1px] bg-accent mx-auto mt-12 mb-12"></div>
          <p className="text-lg md:text-xl font-sans font-light text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We don't just build properties; we craft legacies. Through uncompromising quality, architectural brilliance, and a vision for the future, our developments have redefined the skyline and the standard of luxury living.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
