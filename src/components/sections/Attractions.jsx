import SectionTitle from "../ui/SectionTitle";
import aquariumImage from "../../assets/images/aquarium.jpg";
import iceRinkImage from "../../assets/images/ice-rink.jpg";
import vrParkImage from "../../assets/images/vr-park.jpg";
import fountainImage from "../../assets/images/dubai-fountain.jpg";

const attractions = [
  {
    name: "Dubai Aquarium & Underwater Zoo",
    stat: "33,000+",
    statLabel: "aquatic animals",
    description:
      "One of the world's largest indoor aquariums, visible from the mall floor.",
    image: aquariumImage,
  },
  {
    name: "Dubai Ice Rink",
    stat: "Olympic",
    statLabel: "size ice rink",
    description: "Full Olympic-size ice rink — unique in the Middle East.",
    image: iceRinkImage,
  },
  {
    name: "VR Park",
    stat: "30+",
    statLabel: "VR experiences",
    description: "Dubai's largest virtual reality and gaming destination.",
    image: vrParkImage,
  },
  {
    name: "Dubai Fountain",
    stat: "275M",
    statLabel: "gallons of water",
    description:
      "The world's largest choreographed fountain system, just steps away.",
    image: fountainImage,
  },
];

export default function Attractions() {
  return (
    <section
      id="attractions"
      className="min-h-screen bg-charcoal-900 py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Attractions & Entertainment"
          title={
            <>
              Not A Mall.
              <br />
              <span className="text-gold-400 italic">A Destination.</span>
            </>
          }
          subtitle="World-class attractions that no standalone retailer, venue, or brand can replicate. This is what makes The Dubai Mall impossible to ignore."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {attractions.map((a) => (
            <div
              key={a.name}
              className="relative overflow-hidden bg-charcoal-800 border border-white/5 hover:border-gold-500/30 transition-all group"
            >
              {/* 👇 Background image with dark overlay */}
              <div className="absolute inset-0 z-0">
                <img
                  src={a.image}
                  alt={a.name}
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                />
              </div>

              {/* Content on top of image */}
              <div className="relative z-10 p-8">
                <div className="flex items-start justify-between mb-6">
                  <h3 className="font-display text-2xl text-white font-light group-hover:text-gold-400 transition-colors">
                    {a.name}
                  </h3>
                  <div className="text-right">
                    <p className="font-display text-3xl text-gold-400">
                      {a.stat}
                    </p>
                    <p className="font-mono text-xs text-white/40 tracking-wider">
                      {a.statLabel}
                    </p>
                  </div>
                </div>
                <p className="font-body text-sm text-white/50 leading-relaxed">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
