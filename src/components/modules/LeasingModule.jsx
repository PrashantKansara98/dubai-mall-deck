import { Link } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import CTAButton from "../ui/CTAButton";
import leasingImage from "../../assets/images/retail-interior.jpg";

const leasingCategories = [
  {
    type: "Luxury Flagship",
    description:
      "Fashion Avenue & premium boulevards for the world's most coveted brands.",
    audience: "High-net-worth individuals, tourists, regional elite",
    areas: ["Fashion Avenue", "The Boulevard", "Waterfront Promenade"],
  },
  {
    type: "Mid-Tier Retail",
    description:
      "High-footfall zones designed for maximum commercial throughput.",
    audience: "Young professionals, families, tourists",
    areas: ["Main Mall", "Souk Level", "Ground Floor"],
  },
  {
    type: "F&B",
    description:
      "Dining destinations that become a reason to visit, not just an afterthought.",
    audience: "All demographics",
    areas: ["Waterfront Dining", "Food Court", "Entertainment Zone"],
  },
  {
    type: "Pop-Up & Activations",
    description:
      "Short-term, high-impact retail footprints for launches and campaigns.",
    audience: "Targeted campaign audiences",
    areas: ["Grand Atrium", "Key Corridors", "Fountain Views"],
  },
];

export default function LeasingModule() {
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
          eyebrow="Leasing"
          title={
            <>
              Your Store.
              <br />
              <span className="text-gold-400 italic">The World's Stage.</span>
            </>
          }
          subtitle="1,200+ stores. Endless opportunity. Find the leasing path built for your brand."
        />

        {/* 👇 ADD THIS — leasing image banner */}
        <div className="relative w-full h-80 mb-16 overflow-hidden">
          <img
            src={leasingImage}
            alt="Dubai Mall Retail Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-900/60" />
          <div className="absolute bottom-8 left-8">
            <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-2">
              Premium Retail Space
            </p>
            <p className="font-display text-4xl text-white font-light">
              1,200+ Stores.
              <br />
              <span className="text-gold-400 italic">One Address.</span>
            </p>
          </div>
        </div>

        {/* Leasing categories */}
        <div className="space-y-px bg-white/5">
          {leasingCategories.map((cat) => (
            <div
              key={cat.type}
              className="bg-charcoal-900 p-10 hover:bg-charcoal-800 transition-colors"
            >
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-2">
                    Category
                  </p>
                  <h3 className="font-display text-2xl text-white font-light">
                    {cat.type}
                  </h3>
                </div>
                <div>
                  <p className="font-body text-sm text-white/60 mb-3">
                    {cat.description}
                  </p>
                  <p className="font-mono text-xs text-white/40">
                    Audience: {cat.audience}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-white/40 uppercase tracking-wider mb-2">
                    Available Zones
                  </p>
                  <ul className="space-y-1">
                    {cat.areas.map((area) => (
                      <li
                        key={area}
                        className="font-body text-sm text-white/60 flex gap-2"
                      >
                        <span>→</span> {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 border border-gold-500/30 p-12 text-center">
          <h3 className="font-display text-4xl text-white font-light mb-4">
            Ready to Lease Space?
          </h3>
          <p className="font-body text-white/50 mb-8">
            Let's discuss the perfect retail solution for your brand.
          </p>
          <CTAButton href="mailto:leasing@thedubaimall.com">
            Start Leasing Inquiry
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
