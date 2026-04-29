import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="font-display text-4xl text-white font-light mb-4">
              Ready to be part of
              <br />
              <span className="text-gold-400 italic">The Dubai Mall?</span>
            </h2>
            <p className="font-body text-white/50 text-sm leading-relaxed">
              Contact our commercial team for leasing, sponsorship, and event
              inquiries.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-4">
              Quick Links
            </p>
            <ul className="space-y-2">
              {[
                { label: "Events", to: "/events" },
                { label: "Sponsorship", to: "/sponsorship" },
                { label: "Leasing", to: "/leasing" },
                { label: "Venues", to: "/venues" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-white/50 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs text-gold-400 tracking-widest uppercase mb-4">
              Contact
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:leasing@thedubaimall.com"
                  className="font-body text-sm text-white/50 hover:text-gold-400 transition-colors"
                >
                  Leasing Enquiries
                </a>
              </li>
              <li>
                <a
                  href="mailto:events@thedubaimall.com"
                  className="font-body text-sm text-white/50 hover:text-gold-400 transition-colors"
                >
                  Events & Venues
                </a>
              </li>
              <li>
                <a
                  href="mailto:partnerships@thedubaimall.com"
                  className="font-body text-sm text-white/50 hover:text-gold-400 transition-colors"
                >
                  Brand Partnerships
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-xl text-gold-400 tracking-widest">
            DUBAI MALL
          </p>
          <p className="font-mono text-xs text-white/20">
            © 2024 The Dubai Mall. This is a sales presentation deck.
          </p>
        </div>
      </div>
    </footer>
  );
}
