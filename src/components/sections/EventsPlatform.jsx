import { Link } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import CTAButton from "../ui/CTAButton";
import eventsCrowdImage from "../../assets/images/events-crowd.jpg";

export default function EventsPlatform() {
  return (
    <section id="events" className="min-h-screen bg-charcoal-800 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Events & Platform"
          title={
            <>
              A Global Stage.
              <br />
              <span className="text-gold-400 italic">Your Event Here.</span>
            </>
          }
          subtitle="From intimate brand activations to 50,000-person spectacles — The Dubai Mall is the world's most watched commercial stage."
        />

        {/* 👇 ADD THIS — full width image banner */}
        <div className="relative w-full h-72 mb-16 overflow-hidden">
          <img
            src={eventsCrowdImage}
            alt="Events at Dubai Mall"
            className="w-full h-full object-cover"
          />
          {/* dark overlay so text above it stays readable */}
          <div className="absolute inset-0 bg-charcoal-900/50" />
          {/* overlay text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-display text-4xl md:text-6xl text-white font-light text-center">
              500+ Events.
              <br />
              <span className="text-gold-400 italic">Every Year.</span>
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-px bg-white/5 mb-16">
          {[
            { stat: "500+", label: "Events Per Year" },
            { stat: "50K+", label: "Fountain Crowd Capacity" },
            { stat: "160+", label: "Nationalities Reached" },
          ].map((item) => (
            <div key={item.label} className="bg-charcoal-800 p-12 text-center">
              <p className="font-display text-6xl text-gold-400 font-light">
                {item.stat}
              </p>
              <p className="font-mono text-xs text-white/40 tracking-widest uppercase mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Phase 2 module links */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-white/10 p-10 hover:border-gold-500/40 transition-colors">
            <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-4">
              Module
            </p>
            <h3 className="font-display text-3xl text-white font-light mb-4">
              Events & Venue Booking
            </h3>
            <p className="font-body text-sm text-white/50 mb-8">
              Explore our full events portfolio, venue capabilities, and past
              highlights.
            </p>
            <Link to="/events">
              <CTAButton variant="outline">Explore Events Module</CTAButton>
            </Link>
          </div>
          <div className="border border-white/10 p-10 hover:border-gold-500/40 transition-colors">
            <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-4">
              Module
            </p>
            <h3 className="font-display text-3xl text-white font-light mb-4">
              Sponsorship & Brand Partnerships
            </h3>
            <p className="font-body text-sm text-white/50 mb-8">
              Audience data, partnership tiers, and activation examples.
            </p>
            <Link to="/sponsorship">
              <CTAButton variant="outline">
                Explore Sponsorship Module
              </CTAButton>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
