import { businesses } from "../data/businesses";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="bg-[#111110] text-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="text-3xl md:text-4xl font-semibold tracking-tight font-instrument-sans">
              Local<span style={{ color: "#16A34A" }}>SM</span>
            </div>
            <p className="mt-5 text-white/60 max-w-sm leading-relaxed">
              A group of companies building the future of local commerce,
              services and community — close to where you live.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-white/40 uppercase tracking-wider">
              Businesses
            </h4>
            <ul className="mt-5 space-y-3">
              {businesses.map((b) => (
                <li key={b.slug}>
                  <a
                    href={`/our-businesses/${b.slug}`}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {b.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-white/40 uppercase tracking-wider">
              Company
            </h4>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="/letter"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Founder's note
                </a>
              </li>
              <li>
                <a
                  href="/culture"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Culture
                </a>
              </li>
              <li>
                <a
                  href="/investor-relations/results"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Investor relations
                </a>
              </li>
              <li>
                <a
                  href="/investor-relations/impact"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Impact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-white/40 uppercase tracking-wider">
              Get in touch
            </h4>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="mailto:hello@localsm.com"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  hello@localsm.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:press@localsm.com"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  press@localsm.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:investors@localsm.com"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  investors@localsm.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} LocalSM Group. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="/" className="hover:text-white/80 transition-colors">
              Privacy
            </a>
            <a href="/" className="hover:text-white/80 transition-colors">
              Terms
            </a>
            <a href="/" className="hover:text-white/80 transition-colors">
              Careers
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
