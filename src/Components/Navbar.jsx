import { useState, useEffect } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink-950/90 backdrop-blur-md border-b border-ink-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="font-semibold tracking-tight text-white text-[15px]">
          Ahmed Issa
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-medium bg-white text-ink-950 px-4 py-2 rounded-full hover:bg-accent transition-colors"
          >
            Hire me
          </a>
        </nav>

        <button
          className="md:hidden text-ink-300 text-xl"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <i className={open ? "fas fa-times" : "fas fa-bars"}></i>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-800 bg-ink-950">
          <div className="px-5 py-4 flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-ink-300 py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="text-sm font-medium bg-white text-ink-950 px-4 py-2.5 rounded-full text-center mt-1"
            >
              Hire me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
