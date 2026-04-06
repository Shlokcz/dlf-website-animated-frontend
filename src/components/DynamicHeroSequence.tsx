"use client";

import dynamic from "next/dynamic";

// Provide a stable 400vh skeleton during chunk fetching to prevent CLS layout shift
const HeroSequence = dynamic(() => import("./HeroSequence"), { 
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[400vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-accent font-playfair tracking-widest text-sm uppercase">Loading Experience...</p>
        </div>
      </div>
    </div>
  )
});

export default function DynamicHeroSequence() {
  return <HeroSequence />;
}