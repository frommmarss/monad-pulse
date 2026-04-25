"use client";

export default function HeroSection() {
  return (
    <section className="text-center py-12 sm:py-16 px-4 animate-fade-in" id="hero">
      {/* Animated Title */}
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6 animate-float">
        <span className="gradient-text">Monad Pulse</span>
      </h1>

      {/* Slogan with neon glow */}
      <p className="neon-text-slogan text-lg sm:text-xl lg:text-2xl font-light max-w-2xl mx-auto leading-relaxed text-balance">
        Send a gift in one click for special occasions
        <br className="hidden sm:block" />{" "}
        or for those who make every day special
      </p>

      {/* Decorative divider */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="w-12 h-px bg-gradient-to-r from-transparent to-neon-pink/50" />
        <div className="w-2 h-2 rounded-full bg-neon-pink animate-pulse-glow" />
        <div className="w-12 h-px bg-gradient-to-l from-transparent to-neon-pink/50" />
      </div>
    </section>
  );
}
