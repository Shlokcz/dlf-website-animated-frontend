"use client";

export default function CTASection() {
  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden" id="contact">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Interior"
          className="w-full h-full object-cover filter brightness-[0.25]"
        />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <span className="text-accent uppercase tracking-widest text-sm font-semibold mb-6 block drop-shadow-md">
          Inquire Now
        </span>
        <h2 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-10 leading-tight">
          Experience the <br className="hidden md:block"/> Future of Living
        </h2>
        <button className="bg-transparent border border-accent text-accent hover:bg-accent hover:text-black transition-all duration-500 px-12 py-4 uppercase tracking-widest text-sm font-medium">
          Get in Touch
        </button>
      </div>
    </section>
  );
}
