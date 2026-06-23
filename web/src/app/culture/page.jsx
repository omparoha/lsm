import { ArrowRight } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const CULTURE_IMG =
  "https://raw.createusercontent.com/65220ab0-d5ab-4d56-b9a2-82e75e9b214c/";

const values = [
  {
    title: "Customer first, always",
    body: "Every decision starts with the person on the other side of the order. We earn trust one experience at a time.",
  },
  {
    title: "Owners, not renters",
    body: "We act like the business is ours — because it is. We sweat the details and take responsibility for outcomes.",
  },
  {
    title: "Bias for action",
    body: "We'd rather ship, learn and improve than wait for perfect. Speed is a habit, not an event.",
  },
  {
    title: "Build for the long term",
    body: "We make decisions for the next decade, not the next quarter. Enduring beats impressive.",
  },
  {
    title: "Grow uncomfortable",
    body: "We seek out the hard problems and the honest feedback. Comfort is where growth goes to sleep.",
  },
  {
    title: "Local at heart",
    body: "We never forget who we serve — the people and businesses that make a neighbourhood feel like home.",
  },
];

export default function CulturePage() {
  return (
    <div className="bg-[#F5F3EE] text-[#111110] font-instrument-sans overflow-x-hidden">
      <Navbar theme="dark" />

      {/* HERO */}
      <section className="relative min-h-[80vh] flex items-end">
        <div className="absolute inset-0">
          <img
            src={CULTURE_IMG}
            alt="Working at LocalSM"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />
        </div>
        <div className="relative max-w-[1280px] mx-auto w-full px-5 md:px-10 pb-16 md:pb-24 pt-32">
          <p className="text-white/70 text-sm font-medium uppercase tracking-wider">
            Working at LocalSM
          </p>
          <h1 className="mt-4 text-white text-4xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-[1.03]">
            This is a place designed to grow you.
          </h1>
          <p className="mt-6 text-white/75 text-lg md:text-xl max-w-2xl leading-relaxed">
            We hire people who want to do the most ambitious work of their
            careers — and we give them the freedom, ownership and support to
            actually do it.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-[900px] mx-auto px-5 md:px-10 py-20 md:py-28 text-center">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.08]">
          We're not for everyone. And that's the point.
        </h2>
        <p className="mt-6 text-lg md:text-xl text-[#3a3a37] leading-relaxed">
          LocalSM moves fast and aims high. The work is demanding, the standards
          are unapologetic, and the impact is real. In return, you'll learn more
          here in a year than most people do in five — surrounded by colleagues
          who care as much as you do.
        </p>
      </section>

      {/* VALUES */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 pb-20 md:pb-28">
        <p className="text-sm font-medium text-[#16A34A] uppercase tracking-wider">
          How we work
        </p>
        <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
          The principles that guide us
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-3xl bg-white border border-black/5 p-8 hover:border-black/15 transition-colors"
            >
              <h3 className="text-xl font-semibold">{v.title}</h3>
              <p className="mt-3 text-[#5a5a55] leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111110] text-white py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-2xl leading-[1.06]">
              Come build the future of local life.
            </h2>
            <p className="mt-5 text-white/60 text-lg max-w-xl leading-relaxed">
              We're always looking for exceptional people across engineering,
              operations, design and more.
            </p>
          </div>
          <a
            href="mailto:careers@localsm.com"
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#111110] px-7 py-3.5 font-medium hover:bg-[#16A34A] hover:text-white transition-colors whitespace-nowrap"
          >
            See open roles <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
