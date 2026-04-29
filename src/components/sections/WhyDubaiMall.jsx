import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "../ui/SectionTitle";
import StatCard from "../ui/StatCard";
import { mallStats } from "../../data/stats";
import atriumImage from "../../assets/images/atrium-interior.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function WhyDubaiMall() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".stat-card"),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      },
    );
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="min-h-screen bg-charcoal-900 py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="The Opportunity"
          title={
            <>
              Why The
              <br />
              <span className="text-gold-400 italic">Dubai Mall</span>
            </>
          }
          subtitle="More than a mall — a global city-within-a-city that generates 105 million footfalls annually, outpacing the world's most iconic destinations."
        />

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/5 mb-24">
          {mallStats.map((stat) => (
            <div key={stat.label} className="stat-card bg-charcoal-900">
              <StatCard {...stat} />
            </div>
          ))}
        </div>

        {/* Location block */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono text-xs tracking-widest text-gold-400 uppercase mb-4">
              Location & Access
            </p>
            <h3 className="font-display text-4xl text-white font-light mb-6">
              At the Heart of Downtown Dubai
            </h3>
            <p className="font-body text-white/60 leading-relaxed mb-6">
              Adjacent to the Burj Khalifa — the world's tallest tower — and
              directly connected to the Dubai Metro and Sheikh Zayed Road, The
              Dubai Mall sits at the center of the UAE's most visited urban
              district.
            </p>
            <ul className="space-y-3">
              {[
                "5 minutes from Dubai International Airport (DIFC)",
                "Direct Dubai Metro connection",
                "14,000+ parking spaces",
                "Connected to 3 five-star hotels",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-body text-sm text-white/70"
                >
                  <span className="text-gold-400 mt-1">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Replace with real image */}
          <div className="relative aspect-square bg-charcoal-700 overflow-hidden">
            <img
              src={atriumImage}
              alt="Dubai Mall Atrium"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gold-500/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
