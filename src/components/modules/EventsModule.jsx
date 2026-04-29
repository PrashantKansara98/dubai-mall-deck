import { Link } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import CTAButton from "../ui/CTAButton";
import { pastEvents, venueCapacities } from "../../data/events";
import eventsHallImage from "../../assets/images/events-hall.jpg";

export default function EventsModule() {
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
          eyebrow="Events Module"
          title={
            <>
              Where the World
              <br />
              <span className="text-gold-400 italic">Comes to Perform.</span>
            </>
          }
          subtitle="500+ events per year. From product launches to concerts, The Dubai Mall is the region's most powerful live platform."
        />

        {/* 👇 ADD THIS — events hall image banner */}
        <div className="relative w-full h-80 mb-16 overflow-hidden">
          <img
            src={eventsHallImage}
            alt="Events Hall at Dubai Mall"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-900/60" />
          <div className="absolute bottom-8 left-8">
            <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-2">
              World Class Venues
            </p>
            <p className="font-display text-4xl text-white font-light">
              Every Scale.
              <br />
              <span className="text-gold-400 italic">Every Vision.</span>
            </p>
          </div>
        </div>

        {/* Venue capacities */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {Object.values(venueCapacities).map((venue) => (
            <div
              key={venue.name}
              className="border border-white/10 p-8 hover:border-gold-500/40 transition-colors"
            >
              <h4 className="font-display text-2xl text-white font-light mb-2">
                {venue.name}
              </h4>
              <p className="font-display text-4xl text-gold-400 mb-1">
                {venue.capacity.toLocaleString()}+
              </p>
              <p className="font-mono text-xs text-white/40 tracking-widest uppercase">
                Capacity
              </p>
            </div>
          ))}
        </div>

        {/* Past events */}
        <h3 className="font-display text-3xl text-white font-light mb-8">
          Past Event Highlights
        </h3>
        <div className="space-y-px bg-white/5">
          {pastEvents.map((event) => (
            <div
              key={event.title}
              className="bg-charcoal-900 p-8 flex items-start justify-between hover:bg-charcoal-800 transition-colors"
            >
              <div>
                <span className="font-mono text-xs text-gold-400 tracking-widest uppercase">
                  {event.category}
                </span>
                <h4 className="font-display text-xl text-white font-light mt-1">
                  {event.title}
                </h4>
                <p className="font-body text-sm text-white/50 mt-1">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 border border-gold-500/30 p-12 text-center">
          <h3 className="font-display text-4xl text-white font-light mb-4">
            Ready to Book Your Event?
          </h3>
          <p className="font-body text-white/50 mb-8">
            Contact our events team to discuss your vision.
          </p>
          <CTAButton href="mailto:events@thedubaimall.com">
            Book a Venue
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
