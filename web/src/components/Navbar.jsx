import { useState, useEffect } from "react";

const links = [
  { label: "Our businesses", href: "/#businesses" },
  { label: "Vision", href: "/#vision" },
  { label: "Culture", href: "/culture" },
  { label: "Investors", href: "/investor-relations/results" },
  { label: "Impact", href: "/investor-relations/impact" },
];

export default function Navbar({ theme = "light" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = theme === "dark" && !scrolled;
  const textColor = dark ? "text-white" : "text-[#111110]";
  const barBg = scrolled
    ? "bg-[#F5F3EE]/90 backdrop-blur-md border-b border-black/5"
    : dark
      ? "bg-transparent"
      : "bg-[#F5F3EE]/0";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${barBg}`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="/" className={`flex items-center gap-2 ${textColor}`}>
          <span className="text-xl md:text-2xl font-semibold tracking-tight font-instrument-sans">
            Local
            <span style={{ color: "#16A34A" }}>SM</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-sm font-medium transition-opacity hover:opacity-60 ${textColor}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/#businesses"
          className="hidden md:inline-flex items-center rounded-full bg-[#111110] text-white text-sm font-medium px-5 py-2.5 hover:bg-[#16A34A] transition-colors"
        >
          Explore
        </a>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden flex flex-col gap-1.5 ${textColor}`}
        >
          <span className="block w-6 h-0.5 bg-current" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>

      {open ? (
        <div className="md:hidden bg-[#F5F3EE] border-t border-black/5 px-5 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-[#111110]"
            >
              {l.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
