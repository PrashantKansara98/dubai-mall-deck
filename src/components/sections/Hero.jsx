import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import CTAButton from "../ui/CTAButton";
import heroBg from "../../assets/images/hero-bg.jpg";

export default function Hero() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // GSAP entrance animation timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2 },
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6",
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4",
      );
  }, []);

  return (
    <div
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal-900"
    >
      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Dubai Mall"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <iframe
          className="absolute inset-0 w-full h-full object-cover scale-110"
          src="https://www.youtube.com/embed/A7EyJ_52xko?autoplay=1&mute=1&loop=1&controls=0&playlist=A7EyJ_52xko"
          title="Dubai Mall"
          allow="autoplay"
          style={{ pointerEvents: "none" }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-charcoal-900/60" />
        {/* Gold gradient bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-charcoal-900 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase mb-8">
          The World's Greatest Shopping Destination
        </p>

        <h1
          ref={titleRef}
          className="font-display text-6xl md:text-9xl font-light text-white leading-none mb-8 opacity-0"
        >
          The Dubai
          <br />
          <span className="text-gold-400 italic">Mall</span>
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed opacity-0"
        >
          1.27 million m² of curated commerce, culture, and experience. 105
          million visitors. One address.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 justify-center opacity-0"
        >
          <CTAButton href="#why">Explore the Opportunity</CTAButton>
          <CTAButton variant="outline" href="mailto:leasing@thedubaimall.com">
            Request a Meeting
          </CTAButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-white/30 tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-gold-400 to-transparent animate-pulse" />
      </div>
    </div>
  );
}
