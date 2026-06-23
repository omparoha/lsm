import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { businesses } from "../data/businesses";

const HERO_IMG =
  "https://raw.createusercontent.com/44c84d44-b992-4ffa-bb86-13ae98798084/";
const FOUNDER_IMG =
  "https://raw.createusercontent.com/f33dfaf6-6cd0-4dd9-a84c-ee82ba95ccfb/";
const CULTURE_IMG =
  "https://raw.createusercontent.com/65220ab0-d5ab-4d56-b9a2-82e75e9b214c/";
const IMPACT_IMG =
  "https://raw.createusercontent.com/5009bc44-926e-4d5f-b1a5-8bf448181258/";

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-[#F5F3EE] text-[#111110] font-instrument-sans overflow-x-hidden">
      <Navbar theme="dark" />

      {/* HERO */}
      <section className="relative min-h-screen flex items-end">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="A vibrant local neighbourhood"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />
        </div>

        <div className="relative max-w-[1280px] mx-auto w-full px-5 md:px-10 pb-20 md:pb-28 pt-32">
          <p className="text-white/70 text-sm md:text-base font-medium tracking-wide mb-6">
            The LocalSM Group
          </p>
          <h1 className="text-white text-[2.6rem] leading-[1.05] md:text-[6rem] md:leading-[0.98] font-semibold tracking-tight max-w-5xl">
            LocalSM isn't just a name.
            <br />
            <span className="text-white/55">
              It's a promise to your street.
            </span>
          </h1>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center">
            <a
              href="#businesses"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#111110] px-7 py-3.5 font-medium hover:bg-[#16A34A] hover:text-white transition-colors"
            >
              Our businesses <ArrowRight size={18} />
            </a>
            <a
              href="/letter"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 text-white px-7 py-3.5 font-medium hover:bg-white/10 transition-colors"
            >
              A note from our founder
            </a>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 scroll-cue">
          <ArrowDown size={22} />
        </div>
      </section>

      {/* FOUNDER NOTE */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          <Reveal className="md:col-span-5">
            <div className="rounded-3xl overflow-hidden aspect-[3/2] bg-black/5">
              <img
                src={FOUNDER_IMG}
                alt="LocalSM founder"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="md:col-span-7">
            <p className="text-sm font-medium text-[#16A34A] uppercase tracking-wider">
              A note from our founder
            </p>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.08]">
              We started LocalSM with a simple belief: the businesses closest to
              us deserve the best technology in the world.
            </h2>
            <p className="mt-6 text-lg text-[#3a3a37] leading-relaxed max-w-2xl">
              For too long, the corner shop, the local tradesperson and the
              family kitchen were left behind by the digital economy. LocalSM
              exists to change that — to give every local business the reach,
              the tools and the trust they need to thrive.
            </p>
            <a
              href="/letter"
              className="mt-8 inline-flex items-center gap-2 font-medium text-[#111110] hover:text-[#16A34A] transition-colors"
            >
              Read the full note <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* OUR BUSINESSES */}
      <section
        id="businesses"
        className="bg-[#111110] text-white py-20 md:py-32"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <Reveal>
            <p className="text-sm font-medium text-[#16A34A] uppercase tracking-wider">
              Our businesses
            </p>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl leading-[1.08]">
              Four companies, one mission — to bring the world closer to home.
            </h2>
            <p className="mt-6 text-white/60 text-lg max-w-2xl leading-relaxed">
              Each brand under the LocalSM umbrella shares the same principles:
              put people first, build for the long term, and make local life
              effortless.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {businesses.map((b, i) => (
              <Reveal delay={i * 90} key={b.slug}>
                <a
                  href={`/our-businesses/${b.slug}`}
                  className="group block rounded-3xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-white/25 transition-colors h-full"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={b.image}
                      alt={b.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-7 md:p-9">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: b.color }}
                      />
                      <h3 className="text-2xl font-semibold">{b.name}</h3>
                    </div>
                    <p className="mt-1 text-white/50 font-medium">
                      {b.tagline}
                    </p>
                    <p className="mt-4 text-white/70 leading-relaxed">
                      {b.short}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-medium text-white group-hover:gap-3 transition-all">
                      Learn more <ArrowRight size={18} />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section
        id="vision"
        className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-32"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <Reveal>
            <span className="text-7xl md:text-8xl font-semibold tracking-tight text-[#16A34A]">
              01
            </span>
            <h3 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              Our vision
            </h3>
            <p className="mt-5 text-lg text-[#3a3a37] leading-relaxed">
              A world where everything you need is just around the corner —
              where local businesses flourish, communities stay connected, and
              technology serves the places people actually live.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <span className="text-7xl md:text-8xl font-semibold tracking-tight text-[#16A34A]">
              02
            </span>
            <h3 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              Our mission
            </h3>
            <p className="mt-5 text-lg text-[#3a3a37] leading-relaxed">
              To build enduring companies that empower local businesses, delight
              customers, and create opportunity in every neighbourhood we serve
              — responsibly, and for the long term.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CULTURE */}
      <section className="relative">
        <div className="relative h-[60vh] md:h-[80vh]">
          <img
            src={CULTURE_IMG}
            alt="Working at LocalSM"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-[1280px] mx-auto w-full px-5 md:px-10">
              <Reveal>
                <p className="text-white/70 text-sm font-medium uppercase tracking-wider">
                  Working at LocalSM
                </p>
                <h2 className="mt-4 text-white text-3xl md:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]">
                  A place to do the best, most ambitious work of your life.
                </h2>
                <a
                  href="/culture"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-[#111110] px-7 py-3.5 font-medium hover:bg-[#16A34A] hover:text-white transition-colors"
                >
                  Explore our culture <ArrowRight size={18} />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PERFORMANCE */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-32">
        <Reveal>
          <p className="text-sm font-medium text-[#16A34A] uppercase tracking-wider">
            Our performance at a glance
          </p>
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl leading-[1.08]">
            Built on transparency, accountability and disciplined growth.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "300+", label: "Cities served" },
            { value: "60M+", label: "Monthly orders" },
            { value: "320k", label: "Local partners" },
            { value: "₹18,400 Cr", label: "Annual GMV" },
          ].map((s, i) => (
            <Reveal delay={i * 80} key={s.label}>
              <div className="rounded-3xl bg-white border border-black/5 p-7 md:p-9 h-full">
                <div className="text-3xl md:text-5xl font-semibold tracking-tight">
                  {s.value}
                </div>
                <div className="mt-2 text-[#6b6b66] font-medium">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <a
            href="/investor-relations/results"
            className="mt-10 inline-flex items-center gap-2 font-medium text-[#111110] hover:text-[#16A34A] transition-colors"
          >
            See our latest results <ArrowRight size={18} />
          </a>
        </Reveal>
      </section>

      {/* IMPACT */}
      <section className="bg-[#0F2A1F] text-white py-20 md:py-32">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
            <Reveal className="md:col-span-6">
              <p className="text-sm font-medium text-[#5BD99A] uppercase tracking-wider">
                Our impact beyond business
              </p>
              <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.08]">
                Committed to greener streets and stronger communities.
              </h2>
              <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-xl">
                We're working toward 100% electric deliveries, fair livelihoods
                for every partner, and measurable progress on the issues that
                matter most to the communities we serve.
              </p>
              <a
                href="/investor-relations/impact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-[#0F2A1F] px-7 py-3.5 font-medium hover:bg-[#5BD99A] transition-colors"
              >
                Learn more <ArrowRight size={18} />
              </a>
            </Reveal>
            <Reveal delay={120} className="md:col-span-6">
              <div className="rounded-3xl overflow-hidden aspect-[3/2]">
                <img
                  src={IMPACT_IMG}
                  alt="Sustainable deliveries"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx global>{`
        @keyframes scrollCue {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 8px); }
        }
        .scroll-cue { animation: scrollCue 1.8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
