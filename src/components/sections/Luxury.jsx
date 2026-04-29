import SectionTitle from "../ui/SectionTitle";
import fashionAvenueImage from "../../assets/images/fashion-avenue.jpg";

export default function Luxury() {
  const luxuryBrands = [
    {
      name: "Fashion Avenue",
      description: "350,000 sq ft of the world's most coveted fashion labels",
    },
    {
      name: "The Boulevard",
      description:
        "Curated luxury retail connecting high-end hospitality and boutiques",
    },
    {
      name: "Gold Souk",
      description: "Traditional luxury meets contemporary design",
    },
  ];

  return (
    <section
      id="luxury"
      className="min-h-screen bg-charcoal-900 py-32 px-6 relative overflow-hidden"
    >
      {/* Gold accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Luxury"
          title={
            <>
              Fashion Avenue.
              <br />
              <span className="text-gold-400 italic">Redefined.</span>
            </>
          }
          subtitle="The Dubai Mall's Fashion Avenue is the largest luxury retail precinct in the world — a 350,000 sq ft cathedral of high fashion attracting the globe's most discerning consumers."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {luxuryBrands.map((item) => (
            <div
              key={item.name}
              className="border-t border-gold-500/30 pt-8 group hover:border-gold-400 transition-colors"
            >
              <h3 className="font-display text-2xl text-white font-light mb-3 group-hover:text-gold-400 transition-colors">
                {item.name}
              </h3>
              <p className="font-body text-sm text-white/50 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Large image */}
        <div className="mt-16 aspect-video relative overflow-hidden">
          <img
            src={fashionAvenueImage}
            alt="Fashion Avenue"
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback if image fails
              e.target.style.display = "none";
              e.target.parentElement.style.background = "#1a1a1a";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/60 to-transparent" />
          <div className="absolute bottom-8 left-8">
            <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-2">
              Fashion Avenue
            </p>
            <p className="font-display text-4xl text-white">
              World Class.
              <br />
              World Stage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
