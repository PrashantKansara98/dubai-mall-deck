import SectionTitle from "../ui/SectionTitle";

const diningHighlights = [
  {
    name: "The Dubai Fountain",
    desc: "Dine with a view of the world's largest dancing fountain",
  },
  {
    name: "Restaurants at the Waterfront",
    desc: "200+ dining options from casual to Michelin-starred",
  },
  {
    name: "Food Court & Markets",
    desc: "Global cuisines under one iconic roof",
  },
  {
    name: "Celebrity Chef Restaurants",
    desc: "World-renowned chefs with flagship locations",
  },
];

export default function DiningLifestyle() {
  return (
    <section id="dining" className="min-h-screen bg-charcoal-800 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Dining & Lifestyle"
          title={
            <>
              200+ Restaurants.
              <br />
              <span className="text-gold-400 italic">Zero Compromises.</span>
            </>
          }
          subtitle="Food is not an afterthought here — it's an event. From Michelin-starred chefs to iconic street food, dining at The Dubai Mall is a destination in itself."
        />

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-8">
            {diningHighlights.map((item) => (
              <div key={item.name} className="flex gap-6">
                <div className="w-px bg-gold-500/30 shrink-0" />
                <div>
                  <h4 className="font-display text-xl text-white font-light mb-1">
                    {item.name}
                  </h4>
                  <p className="font-body text-sm text-white/50">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Video embed */}
          <div className="aspect-video bg-charcoal-700 relative overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/A7EyJ_52xko?si=ht4Qcz9sXiJkmOjX?autoplay=1&mute=1&loop=1&controls=0"
              className="w-full h-full"
              allow="autoplay"
              title="Dubai Fountain"
              style={{ pointerEvents: "none" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
