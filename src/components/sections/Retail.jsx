import SectionTitle from "../ui/SectionTitle";
import CTAButton from "../ui/CTAButton";
import { Link } from "react-router-dom";

// ✅ New tenants array with logos — replaces old luxuryTenants + retailTenants
const tenants = [
  {
    name: "Louis Vuitton",
    logo: "https://i.pinimg.com/1200x/26/9b/cd/269bcd3cf6bebc00a556e729acec1dd3.jpg",
  },
  {
    name: "Chanel",
    logo: "https://i.pinimg.com/1200x/5d/83/f2/5d83f26f9a6f7fce5eec41d5d95ae0d7.jpg",
  },
  {
    name: "Hermès",
    logo: "https://i.pinimg.com/1200x/b9/f4/03/b9f40396ead812b946157fcad8aed80c.jpg",
  },
  {
    name: "Gucci",
    logo: "https://i.pinimg.com/736x/a8/a1/61/a8a161226b498829b99c8f6858e513b4.jpg",
  },
  {
    name: "Dior",
    logo: "https://i.pinimg.com/736x/69/e6/1c/69e61c99035e8d316916de6d3a7ab52a.jpg",
  },
  {
    name: "Prada",
    logo: "https://i.pinimg.com/1200x/19/a6/64/19a664e93e4a1ac0df504db6c3f40a02.jpg",
  },
  {
    name: "Cartier",
    logo: "https://i.pinimg.com/736x/5d/d9/bb/5dd9bb2f2b2437afaed70a067cfb3043.jpg",
  },
  {
    name: "Rolex",
    logo: "https://i.pinimg.com/736x/4f/41/d8/4f41d8120a7c6fc1ab806193a27e6673.jpg",
  },
  {
    name: "Bottega Veneta",
    logo: "https://i.pinimg.com/736x/f5/c4/c5/f5c4c5c4cf9a984804e0e60ef3ec3552.jpg",
  },
  {
    name: "Burberry",
    logo: "https://i.pinimg.com/736x/96/ea/fa/96eafaedc9df66fe69ab833230d8ab46.jpg",
  },
  {
    name: "Zara",
    logo: "https://i.pinimg.com/webp85/1200x/e2/17/eb/e217eb8b150b4113ca618a314f8801bc.webp",
  },
  {
    name: "H&M",
    logo: "https://i.pinimg.com/736x/9a/7e/e1/9a7ee103714f5835033dbcfe4ccc170f.jpg",
  },
  {
    name: "Nike",
    logo: "https://i.pinimg.com/webp85/1200x/ed/45/2d/ed452d2d7335442e503eed35c36d0791.webp",
  },
  {
    name: "Apple",
    logo: "https://i.pinimg.com/webp85/736x/60/6b/c0/606bc0717982547e555a514b479365a0.webp",
  },
  {
    name: "Adidas",
    logo: "https://i.pinimg.com/webp85/736x/85/e8/ac/85e8ac7e34fc40846fedd80dee7bec86.webp",
  },
  {
    name: "Lululemon",
    logo: "https://i.pinimg.com/736x/4f/09/4a/4f094a61fafbc52fff6772db0fad243f.jpg",
  },
  {
    name: "Sephora",
    logo: "https://i.pinimg.com/webp85/736x/87/67/0b/87670b9cdd14296c0bcdadf16c5d8a3a.webp",
  },
  {
    name: "Marks & Spencer",
    logo: "https://i.pinimg.com/736x/38/c4/1b/38c41b4c8b6ade51670879db70623e23.jpg",
  },
];

export default function Retail() {
  return (
    <section id="retail" className="min-h-screen bg-charcoal-800 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Retail"
          title={
            <>
              1,200+ Stores.
              <br />
              <span className="text-gold-400 italic">One Address.</span>
            </>
          }
          subtitle="From flagship luxury boutiques to global fast-fashion leaders — every retail category is represented at its highest expression."
        />

        {/* ✅ Tenant logo grid — uses new tenants array */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-px bg-white/5 mb-16">
          {tenants.map((tenant) => (
            <div
              key={tenant.name}
              className="bg-charcoal-800 p-6 flex flex-col items-center justify-center gap-3 hover:bg-charcoal-700 transition-all group cursor-default"
            >
              {/* Logo */}
              <div className="w-12 h-12 flex items-center justify-center">
                <img
                  src={tenant.logo}
                  alt={tenant.name}
                  className="w-full h-full object-contain filter grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
              {/* Brand name */}
              <span className="font-display text-xs text-white/40 group-hover:text-gold-400 transition-colors text-center">
                {tenant.name}
              </span>
            </div>
          ))}
        </div>

        {/* Leasing CTA */}
        <div className="border border-white/10 p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-display text-3xl text-white font-light mb-2">
              Find Your Place in the World's Greatest Mall
            </h3>
            <p className="font-body text-white/50 text-sm">
              Leasing opportunities across all retail categories
            </p>
          </div>
          <Link to="/leasing">
            <CTAButton>View Leasing Options</CTAButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
