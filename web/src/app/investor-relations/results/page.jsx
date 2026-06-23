import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ArrowLeft, Download, TrendingUp } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const revenueData = [
  { year: "2021", value: 1850 },
  { year: "2022", value: 3120 },
  { year: "2023", value: 5640 },
  { year: "2024", value: 8900 },
  { year: "2025", value: 13200 },
];

const ordersData = [
  { q: "Q1", value: 38 },
  { q: "Q2", value: 44 },
  { q: "Q3", value: 51 },
  { q: "Q4", value: 60 },
];

const reports = [
  { title: "FY2025 Annual Report", date: "May 2026", type: "PDF · 4.2 MB" },
  {
    title: "Q4 FY2025 Earnings Release",
    date: "Apr 2026",
    type: "PDF · 1.1 MB",
  },
  {
    title: "Q4 FY2025 Investor Presentation",
    date: "Apr 2026",
    type: "PDF · 6.8 MB",
  },
  {
    title: "Q3 FY2025 Earnings Release",
    date: "Jan 2026",
    type: "PDF · 1.0 MB",
  },
];

export default function ResultsPage() {
  return (
    <div className="bg-[#F5F3EE] text-[#111110] font-instrument-sans overflow-x-hidden">
      <Navbar theme="light" />

      <section className="max-w-[1280px] mx-auto px-5 md:px-10 pt-32 md:pt-40 pb-12">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6b6b66] hover:text-[#111110] transition-colors"
        >
          <ArrowLeft size={16} /> Back to home
        </a>
        <p className="mt-10 text-sm font-medium text-[#16A34A] uppercase tracking-wider">
          Investor relations
        </p>
        <h1 className="mt-4 text-4xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-[1.03]">
          Our performance at a glance.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-[#3a3a37] max-w-2xl leading-relaxed">
          Transparency and accountability drive everything we do. Explore our
          latest results, key metrics and the strategy behind our growth.
        </p>
      </section>

      {/* KEY METRICS */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "₹13,200 Cr", label: "FY25 Revenue", sub: "+48% YoY" },
            { value: "60M+", label: "Monthly orders", sub: "+22% YoY" },
            { value: "300+", label: "Cities served", sub: "+60 this year" },
            {
              value: "₹820 Cr",
              label: "Adjusted EBITDA",
              sub: "First full-year profit",
            },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-3xl bg-white border border-black/5 p-7"
            >
              <div className="text-2xl md:text-4xl font-semibold tracking-tight">
                {m.value}
              </div>
              <div className="mt-2 text-[#6b6b66] font-medium">{m.label}</div>
              <div className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#16A34A]">
                <TrendingUp size={14} /> {m.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CHARTS */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white border border-black/5 p-7 md:p-9">
            <h3 className="text-lg font-semibold">Revenue (₹ Cr)</h3>
            <p className="text-[#6b6b66] text-sm">FY2021 – FY2025</p>
            <div className="mt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={revenueData}
                  margin={{ left: -16, right: 8, top: 8 }}
                >
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#16A34A"
                        stopOpacity={0.35}
                      />
                      <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#eee"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="year"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6b6b66", fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6b6b66", fontSize: 12 }}
                  />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#16A34A"
                    strokeWidth={2.5}
                    fill="url(#rev)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-black/5 p-7 md:p-9">
            <h3 className="text-lg font-semibold">Monthly orders (millions)</h3>
            <p className="text-[#6b6b66] text-sm">FY2025 by quarter</p>
            <div className="mt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ordersData}
                  margin={{ left: -16, right: 8, top: 8 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#eee"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="q"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6b6b66", fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#6b6b66", fontSize: 12 }}
                  />
                  <Tooltip cursor={{ fill: "rgba(0,0,0,0.03)" }} />
                  <Bar dataKey="value" fill="#111110" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* REPORTS */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-12 md:py-20">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Financial reports & filings
        </h2>
        <div className="mt-8 rounded-3xl bg-white border border-black/5 overflow-hidden divide-y divide-black/5">
          {reports.map((r) => (
            <a
              key={r.title}
              href="/"
              className="flex items-center justify-between gap-4 p-6 hover:bg-black/[0.02] transition-colors"
            >
              <div>
                <div className="font-semibold">{r.title}</div>
                <div className="text-sm text-[#6b6b66] mt-0.5">
                  {r.date} · {r.type}
                </div>
              </div>
              <span className="flex-shrink-0 w-11 h-11 rounded-full bg-[#F5F3EE] flex items-center justify-center">
                <Download size={18} />
              </span>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
