function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-ink-900">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-sm text-ink-500 mb-2">Contact</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 max-w-lg">
          Let's build something together
        </h2>
        <p className="text-ink-400 text-base mb-10 max-w-md leading-relaxed">
          Open to freelance work, internships, and junior frontend roles.
          Send a message and I'll get back to you.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12">
          <a
            href="mailto:ahmednashatissa@gmail.com"
            className="inline-flex items-center gap-2 bg-white text-ink-950 font-medium text-sm px-6 py-3 rounded-full hover:bg-accent transition-colors w-fit"
          >
            <i className="fas fa-envelope text-xs"></i>
            ahmednashatissa@gmail.com
          </a>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/dev-ahmedissa"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 rounded-full border border-ink-700 flex items-center justify-center text-ink-400 hover:text-white hover:border-ink-500 transition-colors"
            aria-label="GitHub"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/ahmed-issa-62665b400/"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 rounded-full border border-ink-700 flex items-center justify-center text-ink-400 hover:text-white hover:border-ink-500 transition-colors"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a
            href="https://www.instagram.com/ahmedissa.webdev/"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 rounded-full border border-ink-700 flex items-center justify-center text-ink-400 hover:text-white hover:border-ink-500 transition-colors"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100091553002278"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 rounded-full border border-ink-700 flex items-center justify-center text-ink-400 hover:text-white hover:border-ink-500 transition-colors"
            aria-label="Facebook"
          >
            <i className="fab fa-facebook-f"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
