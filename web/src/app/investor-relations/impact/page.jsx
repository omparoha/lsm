import { ArrowLeft, Leaf, HeartPulse, Users } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const IMPACT_IMG =
  "https://raw.createusercontent.com/5009bc44-926e-4d5f-b1a5-8bf448181258/";

const pillars = [
  {
    icon: Leaf,
    title: "Climate-conscious deliveries",
    body: "We're transitioning to 100% electric deliveries by 2030, on the path to net-zero emissions across our ordering and delivery value chain by 2033.",
  },
  {
    icon: HeartPulse,
    title: "Health, safety & wellbeing",
    body: "We prioritise the health, safety and wellbeing of every partner across our value chain — from delivery riders to local sellers.",
  },
  {
    icon: Users,
    title: "Livelihoods & inclusion",
    body: "We create flexible, dignified earning opportunities and invest in the skills that help local workers and businesses grow.",
  },
];

const goals = [
  { value: "100%", label: "EV deliveries by 2030" },
  { value: "Net-zero", label: "value chain by 2033" },
  { value: "1.2M", label: "livelihoods supported" },
  { value: "₹240 Cr", label: "invested in communities" },
];

export default function ImpactPage() {
  return (
    <div className="bg-[#F5F3EE] text-[#111110] font-instrument-sans overflow-x-hidden">
      <Navbar theme="dark" />

      {/* HERO */}
      <section className="relative min-h-[75vh] flex items-end">
        <div className="absolute inset-0">
          <img
            src={IMPACT_IMG}
            alt="Sustainable deliveries"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />
        </div>
        <div className="relative max-w-[1280px] mx-auto w-full px-5 md:px-10 pb-16 md:pb-24 pt-32">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> Back to home
          </a>
          <p className="mt-8 text-[#5BD99A] text-sm font-medium uppercase tracking-wider">
            Our impact beyond business
          </p>
          <h1 className="mt-4 text-white text-4xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-[1.03]">
            A brighter future for the places we serve.
          </h1>
          <p className="mt-6 text-white/75 text-lg md:text-xl max-w-2xl leading-relaxed">
            Responsibility isn't a side project — it's built into how every
            LocalSM company operates.
          </p>
        </div>
      </section>

      {/* GOALS STRIP */}
      <section className="bg-[#0F2A1F] text-white py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {goals.map((g) => (
            <div key={g.label}>
              <div className="text-3xl md:text-5xl font-semibold tracking-tight text-[#5BD99A]">
                {g.value}
              </div>
              <div className="mt-2 text-white/70 font-medium">{g.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl leading-[1.08]">
          Three commitments that shape our decisions.
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-3xl bg-white border border-black/5 p-8"
              >
                <span className="w-12 h-12 rounded-2xl bg-[#EAF7EF] flex items-center justify-center">
                  <Icon size={22} color="#16A34A" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-[#5a5a55] leading-relaxed">{p.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CLOSING */}
      <section className="max-w-[900px] mx-auto px-5 md:px-10 pb-24 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight leading-[1.1]">
          We believe doing right by communities and building a durable business
          are the same thing.
        </h2>
        <p className="mt-6 text-lg text-[#3a3a37] leading-relaxed">
          Our progress is published openly and reviewed every year, because the
          communities we serve deserve to hold us accountable.
        </p>
      </section>

      <Footer />
    </div>
  );
}
