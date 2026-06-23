import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { getBusiness, businesses } from "../../../data/businesses";

export default function BusinessPage(props) {
  const slug = props?.params?.slug;
  const business = getBusiness(slug);

  if (!business) {
    return (
      <div className="bg-[#F5F3EE] text-[#111110] font-instrument-sans min-h-screen">
        <Navbar theme="light" />
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 pt-40 pb-32 text-center">
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">
            We couldn't find that business.
          </h1>
          <a
            href="/#businesses"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#111110] text-white px-7 py-3.5 font-medium hover:bg-[#16A34A] transition-colors"
          >
            View all businesses <ArrowRight size={18} />
          </a>
        </div>
        <Footer />
      </div>
    );
  }

  const others = businesses.filter((b) => b.slug !== business.slug);

  return (
    <div className="bg-[#F5F3EE] text-[#111110] font-instrument-sans overflow-x-hidden">
      <Navbar theme="dark" />

      {/* HERO */}
      <section className="relative min-h-[70vh] flex items-end">
        <div className="absolute inset-0">
          <img
            src={business.image}
            alt={business.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />
        </div>
        <div className="relative max-w-[1280px] mx-auto w-full px-5 md:px-10 pb-16 md:pb-20 pt-32">
          <a
            href="/#businesses"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> All businesses
          </a>
          <div className="mt-6 flex items-center gap-3">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ backgroundColor: business.color }}
            />
            <span className="text-white/70 font-medium">
              {business.tagline}
            </span>
          </div>
          <h1 className="mt-3 text-white text-5xl md:text-8xl font-semibold tracking-tight">
            {business.name}
          </h1>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-7">
            <p
              className="text-sm font-medium uppercase tracking-wider"
              style={{ color: business.color }}
            >
              Overview
            </p>
            <div className="mt-5 space-y-6 text-xl md:text-2xl leading-relaxed text-[#2c2c2a] font-medium">
              {business.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="md:col-span-5">
            <div
              className="rounded-3xl p-8"
              style={{ backgroundColor: business.accentBg }}
            >
              <h3 className="text-lg font-semibold">What sets us apart</h3>
              <ul className="mt-5 space-y-4">
                {business.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: business.color }}
                    >
                      <Check size={14} color="#fff" />
                    </span>
                    <span className="text-[#2c2c2a] leading-snug">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#111110] text-white py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {business.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-3xl bg-white/[0.04] border border-white/10 p-8"
              >
                <div
                  className="text-4xl md:text-6xl font-semibold tracking-tight"
                  style={{ color: business.color }}
                >
                  {s.value}
                </div>
                <div className="mt-2 text-white/60 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OTHER BUSINESSES */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          More from the LocalSM Group
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {others.map((b) => (
            <a
              key={b.slug}
              href={`/our-businesses/${b.slug}`}
              className="group rounded-3xl overflow-hidden bg-white border border-black/5 hover:border-black/15 transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={b.image}
                  alt={b.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{b.name}</h3>
                <p className="mt-1 text-[#6b6b66]">{b.tagline}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
