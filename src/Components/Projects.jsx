import projects from "../data/projects";

function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="py-20 sm:py-28 border-t border-ink-900">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm text-ink-500 mb-2">Selected work</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Projects
            </h2>
          </div>
        </div>

        {featured && (
          <a
            href={featured.link}
            target="_blank"
            rel="noreferrer"
            className="group block mb-8 sm:mb-10"
          >
            <div className="relative overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 aspect-[16/9] sm:aspect-[21/9]">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                <div className="flex flex-wrap gap-2 mb-3">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-ink-200 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-1">
                  {featured.title}
                </h3>
                <p className="text-sm text-ink-300 max-w-lg">{featured.desc}</p>
              </div>
            </div>
          </a>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {rest.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 aspect-[16/10] mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[11px] text-ink-500">
                    {tag}
                    {project.tags[project.tags.length - 1] !== tag && (
                      <span className="mx-1.5 text-ink-700">·</span>
                    )}
                  </span>
                ))}
              </div>
              <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-ink-400 mt-1 leading-relaxed">
                {project.desc}
              </p>
              {project.desktopOnly && (
                <p className="text-xs text-ink-500 mt-2">Desktop only</p>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;