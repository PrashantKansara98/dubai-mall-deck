import { Link } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import CTAButton from "../ui/CTAButton";

const venues = [
  {
    name: "Grand Atrium",
    capacity: "10,000+",
    description:
      "The heart of The Dubai Mall, perfect for large-scale events and activations.",
    features: ["High ceilings", "Central location", "Excellent visibility"],
  },
  {
    name: "Dubai Fountain Plaza",
    capacity: "50,000+",
    description:
      "Outdoor spectacular with direct views of the iconic Dubai Fountain.",
    features: [
      "World's largest fountain",
      "Grand open space",
      "International reach",
    ],
  },
  {
    name: "Event Halls",
    capacity: "5,000+",
    description:
      "Flexible indoor spaces with state-of-the-art audio/visual facilities.",
    features: [
      "Customizable layouts",
      "Premium AV systems",
      "Full hospitality",
    ],
  },
];

export default function VenueModule() {
  return (
    <div className="min-h-screen bg-charcoal-900 pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/"
          className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-12 inline-block hover:underline"
        >
          ← Back to Overview
        </Link>

        <SectionTitle
          eyebrow="Venues"
          title={
            <>
              Spaces Built
              <br />
              <span className="text-gold-400 italic">For Impact.</span>
            </>
          }
          subtitle="From intimate gatherings to massive global broadcasts — our venues are engineered for unforgettable experiences."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {venues.map((venue) => (
            <div
              key={venue.name}
              className="bg-charcoal-800 border border-white/10 p-8 hover:border-gold-500/40 transition-colors"
            >
              <h3 className="font-display text-2xl text-white font-light mb-2">
                {venue.name}
              </h3>
              <p className="font-display text-3xl text-gold-400 mb-4">
                {venue.capacity}
              </p>
              <p className="font-body text-sm text-white/60 mb-6">
                {venue.description}
              </p>
              <ul className="space-y-2 mb-8">
                {venue.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-2 font-body text-xs text-white/50"
                  >
                    <span className="text-gold-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <CTAButton
                variant="outline"
                href="mailto:events@thedubaimall.com"
              >
                Inquire
              </CTAButton>
            </div>
          ))}
        </div>

        {/* Gallery section */}
        <div className="mt-24">
          <h3 className="font-display text-3xl text-white font-light mb-8">
            Why Dubai Mall Venues?
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-white/10 p-8">
              <h4 className="font-display text-xl text-white font-light mb-3">
                Global Audience
              </h4>
              <p className="font-body text-sm text-white/50">
                105 million annual visitors from 160+ nationalities create an
                unmatched audience for your message.
              </p>
            </div>
            <div className="border border-white/10 p-8">
              <h4 className="font-display text-xl text-white font-light mb-3">
                Digital Amplification
              </h4>
              <p className="font-body text-sm text-white/50">
                Every event is a media moment — social coverage, press, and
                broadcast reach billions.
              </p>
            </div>
            <div className="border border-white/10 p-8">
              <h4 className="font-display text-xl text-white font-light mb-3">
                Iconic Location
              </h4>
              <p className="font-body text-sm text-white/50">
                Heart of Dubai's most visited commercial district, adjacent to
                world landmarks.
              </p>
            </div>
            <div className="border border-white/10 p-8">
              <h4 className="font-display text-xl text-white font-light mb-3">
                Premium Support
              </h4>
              <p className="font-body text-sm text-white/50">
                World-class event management, security, hospitality, and
                logistics expertise.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 border border-gold-500/30 p-12 text-center">
          <h3 className="font-display text-4xl text-white font-light mb-4">
            Book Your Venue Today
          </h3>
          <p className="font-body text-white/50 mb-8">
            Contact our event specialist team
          </p>
          <CTAButton href="mailto:events@thedubaimall.com">
            Contact Events Team
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
