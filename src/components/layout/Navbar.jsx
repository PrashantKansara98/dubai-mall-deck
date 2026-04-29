import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Overview", href: "#why" },
  { label: "Retail", href: "#retail" },
  { label: "Dining", href: "#dining" },
  { label: "Events", href: "#events" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal-900/95 backdrop-blur-md py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-xl text-gold-400 tracking-widest uppercase"
        >
          Dubai Mall
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-sm text-white/70 hover:text-gold-400 transition-colors tracking-wider uppercase"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="mailto:leasing@thedubaimall.com"
          className="hidden md:block bg-gold-500 hover:bg-gold-400 text-charcoal-900 font-body text-sm font-medium px-5 py-2 transition-colors tracking-wider"
        >
          Enquire Now
        </a>
      </div>
    </nav>
  );
}
