const HeroSection = ({ profile }) => (
  <section
    id="home"
    className="min-h-[70vh] flex flex-col justify-center items-start mb-32"
  >
    <div className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
      Available for new opportunities
    </div>
    <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
      Hi, I'm{" "}
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
        {profile.name}
      </span>
    </h1>
    <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl leading-relaxed">
      {profile.role}. {profile.description}
    </p>
    <div className="flex flex-wrap gap-4">
      <a
        href="#projects"
        className="px-8 py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-semibold hover:scale-105 active:scale-95 transition-all"
      >
        View My Work
      </a>
      <a
        href="#contact"
        className="px-8 py-4 border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
      >
        Contact Me
      </a>
    </div>
  </section>
);

export default HeroSection;
