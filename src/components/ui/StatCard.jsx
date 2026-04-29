import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function StatCard({ value, suffix, label }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div
      ref={ref}
      className="text-center p-8 border border-white/10 hover:border-gold-500/40 transition-colors"
    >
      <div className="font-display text-5xl md:text-6xl text-gold-400 font-light mb-2">
        {inView ? <CountUp end={value} duration={2.5} separator="," /> : "0"}
        <span>{suffix}</span>
      </div>
      <p className="font-mono text-xs tracking-widest text-white/50 uppercase">
        {label}
      </p>
    </div>
  );
}
