import { ArrowLeft } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const FOUNDER_IMG =
  "https://raw.createusercontent.com/f33dfaf6-6cd0-4dd9-a84c-ee82ba95ccfb/";

export default function LetterPage() {
  return (
    <div className="bg-[#F5F3EE] text-[#111110] font-instrument-sans overflow-x-hidden">
      <Navbar theme="light" />

      <article className="max-w-[760px] mx-auto px-5 md:px-10 pt-32 md:pt-40 pb-20 md:pb-32">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6b6b66] hover:text-[#111110] transition-colors"
        >
          <ArrowLeft size={16} /> Back to home
        </a>

        <p className="mt-10 text-sm font-medium text-[#16A34A] uppercase tracking-wider">
          A note from our founder
        </p>
        <h1 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
          On building something close to home.
        </h1>

        <div className="mt-10 rounded-3xl overflow-hidden aspect-[3/2]">
          <img
            src={FOUNDER_IMG}
            alt="LocalSM founder"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-12 space-y-6 text-lg leading-relaxed text-[#2c2c2a]">
          <p>
            When we started LocalSM, we kept coming back to one question: why is
            it so hard for the businesses we love most — the ones on our own
            streets — to compete in a digital world?
          </p>
          <p>
            The corner grocer who knows your name. The tradesperson who shows up
            on time. The kitchen that's been feeding a neighbourhood for a
            generation. These businesses are the heartbeat of a community, yet
            they were the last to benefit from the technology that reshaped
            everything else.
          </p>
          <p>
            We set out to fix that. Not with one app, but with a family of
            companies — each obsessed with a different part of local life, all
            sharing the same belief that proximity is a superpower. When the
            things you need are minutes away, life gets simpler, communities get
            stronger, and small businesses get a real shot at growing.
          </p>
          <p>
            Today, LocalSM is four businesses serving hundreds of cities. But
            the ambition that started it all hasn't changed. We measure
            ourselves not by how big we become, but by how much we lift the
            people and places around us.
          </p>
          <p>
            This is a long-term project. We're building institutions meant to
            outlast us — companies that earn trust slowly and keep it for
            decades. If that mission resonates with you, whether as a customer,
            a partner, or a future colleague, I'd love for you to join us.
          </p>
          <p className="pt-4 font-medium text-[#111110]">
            — The Founder, LocalSM
          </p>
        </div>
      </article>

      <Footer />
    </div>
  );
}
