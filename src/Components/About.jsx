import skills from "../data/skills";
import ahmedImg from "../assets/images/ahmed.jpg";

function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-ink-900">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-sm text-ink-500 mb-2">About</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-12">
          A bit about me
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-14 items-start">
          <div className="w-48 sm:w-56 lg:w-full aspect-square rounded-2xl overflow-hidden border border-ink-800">
            <img
              src={ahmedImg}
              alt="Ahmed Issa"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <p className="text-ink-300 text-[15px] sm:text-base leading-relaxed mb-5">
              I'm a 23-year-old frontend developer from Gaza, Palestine. I graduated
              in 2026 from Al-Aqsa University with a degree in Management Information
              Systems.
            </p>
            <p className="text-ink-300 text-[15px] sm:text-base leading-relaxed mb-8">
              I specialize in building modern, responsive websites with React and
              Tailwind CSS. I care about clean code, clear interfaces, and shipping
              work that feels polished.
            </p>

            <div className="mb-8">
              <h3 className="text-sm font-medium text-white mb-3">Education & courses</h3>
              <ul className="space-y-2 text-sm text-ink-400">
                <li>B.Sc. Management Information Systems — Al-Aqsa University</li>
                <li>Frontend Web Development Diploma (React) — SEF Academy</li>
                <li>Full Stack Web Development Diploma (MERN) — SEF Academy</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium text-white mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs sm:text-[13px] px-3 py-1.5 rounded-full border border-ink-700 text-ink-300 bg-ink-900/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
