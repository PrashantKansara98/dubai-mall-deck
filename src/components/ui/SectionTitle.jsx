export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  light = false,
}) {
  return (
    <div className="mb-16">
      {eyebrow && (
        <p className="font-mono text-xs tracking-[0.3em] text-gold-400 uppercase mb-4">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-5xl md:text-7xl font-light leading-tight mb-6 ${
          light ? "text-charcoal-900" : "text-white"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`font-body text-lg max-w-2xl leading-relaxed ${
            light ? "text-charcoal-600" : "text-white/60"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
