function Hero() {
  return (
    <section className="h-screen relative flex items-center justify-center overflow-hidden">
      <img
        src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/482e7b6a-168c-4d0d-b35d-0e2ff4014577_3840w.webp"
        className="absolute inset-0 w-full h-full object-cover brightness-75 hero-img"
        alt="NEOLIA"
      />
      <div className="relative z-10 text-center text-white mix-blend-difference">
        <h1 className="display text-[12vw] leading-none hero-text overflow-hidden">
          <span className="block translate-y-full">REFINED</span>
        </h1>
        <h1 className="display text-[12vw] leading-none hero-text overflow-hidden">
          <span className="block translate-y-full">LIVING</span>
        </h1>
        <p className="mt-8 text-sm uppercase tracking-[0.5em] opacity-0 hero-fade text-white mix-blend-normal">
          Where Design Meets Desire
        </p>
        <a
          href="#about"
          className="mt-12 inline-flex items-center gap-2 px-8 py-4 text-sm uppercase tracking-[0.3em] text-white opacity-0 hero-fade mix-blend-normal border border-white/80"
        >
          Explore →
        </a>
      </div>
    </section>
  );
}

export default Hero;
