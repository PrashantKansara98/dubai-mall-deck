import { useState, useEffect } from "react";

const sections = [
  "hero",
  "why",
  "retail",
  "luxury",
  "dining",
  "attractions",
  "events",
];

export default function SideNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const updateActiveSection = () => {
      // Check if scrolled to bottom
      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (isAtBottom) {
        setActive(sections[sections.length - 1]);
        return;
      }

      // Find which section is most in view
      let currentSection = sections[0];
      let maxVisible = 0;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const visibleHeight =
          Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);

        if (visibleHeight > maxVisible) {
          maxVisible = visibleHeight;
          currentSection = id;
        }
      }

      setActive(currentSection);
    };

    // Run once on mount
    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const navbarOffset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
      {sections.map((id) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          aria-label={`Go to ${id} section`}
          className={`rounded-full transition-all duration-300 ${
            active === id
              ? "w-2 h-2 bg-gold-400 scale-150" // ← active: gold + bigger
              : "w-2 h-2 bg-white/30 hover:bg-white/60" // ← inactive: dim white
          }`}
        />
      ))}
    </div>
  );
}
