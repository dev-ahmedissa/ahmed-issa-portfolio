function Hero() {
  return (
    <section id="home" className="min-h-[88vh] flex items-center pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <p className="text-accent text-sm font-medium mb-5 tracking-wide">
          Frontend Developer
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-white leading-[1.1] max-w-3xl mb-6">
          Building clean, responsive web experiences.
        </h1>

        <p className="text-ink-400 text-base sm:text-lg max-w-xl leading-relaxed mb-10">
          I'm Ahmed Issa — a frontend developer focused on React and Tailwind CSS.
          I turn ideas into fast, modern interfaces that feel simple to use.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-white text-ink-950 font-medium text-sm px-6 py-3 rounded-full hover:bg-accent transition-colors"
          >
            View work
            <i className="fas fa-arrow-right text-xs"></i>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-ink-700 text-ink-200 font-medium text-sm px-6 py-3 rounded-full hover:border-ink-500 hover:text-white transition-colors"
          >
            Contact
          </a>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-500">
          <span>React</span>
          <span className="w-1 h-1 rounded-full bg-ink-700"></span>
          <span>Tailwind CSS</span>
          <span className="w-1 h-1 rounded-full bg-ink-700"></span>
          <span>JavaScript</span>
          <span className="w-1 h-1 rounded-full bg-ink-700"></span>
          <span>Responsive UI</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
