"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "DLF Camellias",
    location: "Golf Course Road, Gurugram",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
  },
  {
    title: "DLF Cyber City",
    location: "DLF Phase 2, Gurugram",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "DLF Magnolias",
    location: "Golf Course Road, Gurugram",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function Showcase() {
  return (
    <section className="bg-black py-32 px-6 lg:px-12 text-white" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div>
            <span className="text-accent uppercase tracking-widest text-sm font-semibold block mb-4">
              Our Portfolio
            </span>
            <h2 className="text-4xl md:text-6xl font-playfair font-bold">
              Signature <br /> Properties
            </h2>
          </div>
          <button className="text-white border-b border-accent pb-1 hover:text-accent transition-colors w-max uppercase text-sm tracking-wider">
            View All Projects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[60vh] w-full overflow-hidden mb-6 filter grayscale group-hover:grayscale-0 transition-all duration-700">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
              <h3 className="text-2xl font-playfair font-semibold mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 font-sans font-light tracking-wide">
                {project.location}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
