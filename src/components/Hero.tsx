import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Elegant Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1)_1px,_transparent_1px)] bg-[length:40px_40px]" />
      </div>
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 container mx-auto px-4 py-20 text-center animate-fade-in">
        {/* Red Ribbon Icon */}
        <div className="mb-8 inline-block">
          <svg width="120" height="120" viewBox="0 0 120 120" className="glow-red">
            <path
              d="M60 20 C 40 30, 30 40, 35 55 C 40 70, 50 80, 60 110 C 70 80, 80 70, 85 55 C 90 40, 80 30, 60 20 Z"
              fill="#ff0000"
              stroke="#cc0000"
              strokeWidth="2"
            />
          </svg>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          World AIDS Day
          <span className="block text-4xl md:text-5xl lg:text-6xl mt-4">2025</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-4 font-semibold">
          December 1, 2025
        </p>

        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">
            "Overcoming disruption, transforming the AIDS response"
          </h2>
          <p className="text-lg md:text-xl text-white/80">
            Together, we stand in solidarity with millions living with HIV, honor those we've lost,
            and commit to ending AIDS as a public health threat.
          </p>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors animate-bounce"
        >
          <span className="text-lg font-semibold">Learn More</span>
          <ArrowDown className="w-6 h-6" />
        </a>
      </div>

      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20 pointer-events-none" />
    </section>
  );
};

export default Hero;
