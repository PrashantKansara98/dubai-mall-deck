import { Link } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import CTAButton from "../ui/CTAButton";

const tiers = [
  {
    name: "Title Partner",
    audience: "105M annual visitors",
    features: [
      "Naming rights to key assets",
      "Exclusive category sponsorship",
      "Premier digital placement",
      "Co-branded events",
    ],
    color: "border-gold-400",
  },
  {
    name: "Premier Partner",
    audience: "30M+ targeted reach",
    features: [
      "Category exclusivity",
      "In-mall activations",
      "Digital & OOH placement",
      "Event co-sponsorship",
    ],
    color: "border-white/30",
  },
  {
    name: "Brand Partner",
    audience: "10M+ activation reach",
    features: [
      "Activation space",
      "Campaign integration",
      "Social amplification",
    ],
    color: "border-white/10",
  },
];

export default function SponsorshipModule() {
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
          eyebrow="Sponsorship & Partnerships"
          title={
            <>
              Your Brand.
              <br />
              <span className="text-gold-400 italic">105M Witnesses.</span>
            </>
          }
          subtitle="No media buy delivers what The Dubai Mall delivers — physical presence, emotional resonance, and 105 million annual touchpoints."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`border ${tier.color} p-8 hover:border-gold-400 transition-colors`}
            >
              <h3 className="font-display text-2xl text-white font-light mb-2">
                {tier.name}
              </h3>
              <p className="font-mono text-xs text-gold-400 tracking-widest mb-6">
                {tier.audience}
              </p>
              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 font-body text-sm text-white/60"
                  >
                    <span className="text-gold-400">—</span>
                    {f}
                  </li>
                ))}
              </ul>
              <CTAButton
                variant="outline"
                href="mailto:partnerships@thedubaimall.com"
              >
                Enquire
              </CTAButton>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
