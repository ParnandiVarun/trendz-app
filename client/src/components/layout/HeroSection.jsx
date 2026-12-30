const HeroSection = () => {
  return (
    <section className="relative h-[540px] md:h-[640px] lg:h-[700px] overflow-hidden bg-[#a69b8d]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-[center_20%]"
        style={{
          backgroundImage: "url('/images/trendz-hero.png')",
        }}
      />

      {/* Directional Editorial Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1e1d1a]/65 via-[#1e1d1a]/25 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex items-center">
        <div className="max-w-xl text-white">
          <p className="text-[11px] font-medium uppercase tracking-[3.5px] text-white/90 mb-5">
            The Spring / Summer Collection
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl leading-[1.1] tracking-tight mb-5">
            Timeless Design.
            <br />
            Modern Essence.
          </h1>

          <p className="text-sm md:text-[15px] leading-relaxed text-white/85 max-w-md mb-8 font-light">
            Discover effortless pieces crafted for a life well-lived.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="#collections"
              className="bg-[#292824] text-white px-8 py-3.5 text-[11px] font-medium uppercase tracking-[2px] hover:bg-white hover:text-[#292824] transition-colors duration-300"
            >
              Shop Women
            </a>

            <a
              href="#collections"
              className="bg-[#f5f2eb] text-[#292824] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[2px] hover:bg-[#d8d0c3] transition-colors duration-300"
            >
              Shop Men
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
