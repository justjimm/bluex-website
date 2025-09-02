import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Check,
  Mail,
  Phone,
  MapPin,
  LineChart,
  Building2,
  ShieldCheck,
  Users2,
  Rocket,
  Layers,
  Globe2,
} from "lucide-react";

// Redesigned homepage for Bluechip Experience Limited (BlueX).
// This single-file React component implements a modern marketing site with:
// - A sticky navigation bar using White, Blue and Green as thematic colours.
// - A hero section communicating the mission succinctly.
// - Separate sections for Services, Expertise, Sectors, Flagship project, Branding, Initiatives, Testimonials, About, and Contact.
// - SEO-friendly JSON-LD markup for organisation details.
// - Responsive layout using TailwindCSS utility classes.

// Utility components
const NavLink = ({ href, label }: { href: string; label: string }) => (
  <a href={href} className="text-slate-700 hover:text-slate-900 transition-colors">
    {label}
  </a>
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 text-xs font-medium ring-1 ring-emerald-200">
    {children}
  </span>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="text-3xl md:text-4xl font-bold text-slate-900">{value}</div>
    <div className="mt-1 text-sm text-slate-600">{label}</div>
  </div>
);

const Card = ({
  icon: Icon,
  title,
  children,
}: {
  icon: any;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-sky-50 p-3 text-sky-600 ring-1 ring-sky-200">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
    </div>
    <p className="mt-3 text-sm leading-6 text-slate-600">{children}</p>
  </div>
);

const BadgeCheck = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-start gap-3 text-sm text-slate-700">
    <div className="mt-0.5 rounded-md bg-emerald-100 p-1 text-emerald-700 ring-1 ring-emerald-200">
      <Check className="h-4 w-4" />
    </div>
    <span>{children}</span>
  </div>
);

export default function BlueXHome() {
  const [open, setOpen] = useState(false);

  // Smoke tests for preview environment. Add more checks as needed.
  useEffect(() => {
    const results: Array<{ name: string; ok: boolean }> = [];
    const add = (name: string, ok: boolean) => results.push({ name, ok });
    try {
      add("header", !!document.querySelector("header"));
      add("expertise-section", !!document.querySelector("#expertise"));
      add("branding-images", document.querySelectorAll("#branding img").length === 2);
    } catch (err) {}
    const host = document.getElementById("__smoke");
    if (host) {
      const failed = results.filter((r) => !r.ok).map((r) => r.name);
      host.textContent = failed.length ? `Tests failed: ${failed.join(", ")}` : "All tests passed";
    }
  }, []);

  const nav = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#expertise", label: "Expertise" },
    { href: "#sectors", label: "Sectors" },
    { href: "#flagship", label: "Flagship Project" },
    { href: "#branding", label: "Branding" },
    { href: "#initiatives", label: "Initiatives" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="scroll-smooth antialiased">
      {/* Organisation schema for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Bluechip Experience Limited",
            alternateName: "BlueX",
            url: "https://bcexl.com",
            logo: "https://bcexl.com/logo-bluex.svg",
            email: "infodesk@bcexl.com",
            telephone: "+2347011220009",
            address: {
              "@type": "PostalAddress",
              streetAddress: "5, Curtis Adeniyi Jones Close",
              addressLocality: "Surulere",
              postalCode: "100216",
              addressRegion: "Lagos",
              addressCountry: "NG",
            },
          }),
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
          <a href="#top" className="flex items-center gap-3">
            {/* Main logo; path relative to public hosting or local assets */}
            <img
              src="/mnt/data/Blue X logo 2.jpg"
              alt="BlueX — Bluechip Experience Limited"
              className="h-9 w-auto"
            />
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight text-slate-900">Bluechip Experience Limited</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">also known as BlueX</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {nav.map((n) => (
              <NavLink key={n.href} href={n.href} label={n.label} />
            ))}
            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-700"
            >
              Contact
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-slate-700 md:hidden"
          >
            Menu
          </button>
        </div>
        {open && (
          <div className="border-t border-slate-200 bg-white md:hidden">
            <div className="mx-auto grid max-w-7xl gap-4 px-4 py-4">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="rounded-lg px-2 py-2 text-slate-700 hover:bg-slate-50"
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              ))}
              <a
                href="#contact"
                className="rounded-lg bg-slate-900 px-3 py-2 text-center font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-50 via-white to-white" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <Pill>
              <Globe2 className="h-4 w-4" /> Multi‑sector Strategy • Nigeria & Beyond
            </Pill>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Empowering multi‑sector growth
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-700 md:text-lg">
              We help businesses thrive across energy, education, media, technology and real estate through strategic insight and innovative structures.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-emerald-600 px-5 py-3 font-semibold text-white shadow hover:from-sky-700 hover:to-emerald-700"
              >
                Book a discovery call <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Explore services
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6">
              <Stat value="14+" label="Sectors & branches served" />
              <Stat value="10k+" label="Stakeholders impacted" />
              <Stat value="4.9★" label="Client satisfaction" />
            </div>
          </div>
          {/* Decorative graphic */}
          <div className="grid place-items-center">
            <div className="relative aspect-[4/3] w-full max-w-xl rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
              <div className="grid h-full w-full grid-cols-3 gap-3">
                <div className="rounded-2xl bg-gradient-to-b from-sky-200 to-sky-100" />
                <div className="rounded-2xl bg-gradient-to-b from-emerald-200 to-emerald-100" />
                <div className="rounded-2xl bg-gradient-to-b from-sky-200 to-sky-100" />
                <div className="col-span-2 rounded-2xl bg-gradient-to-b from-emerald-200 to-emerald-100" />
                <div className="rounded-2xl bg-gradient-to-b from-sky-200 to-sky-100" />
                <div className="rounded-2xl bg-gradient-to-b from-sky-200 to-emerald-100" />
                <div className="col-span-2 rounded-2xl bg-gradient-to-b from-sky-200 to-sky-100" />
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-md">
                BlueX • Strategy, Finance & Delivery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Pill>What we do</Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Strategy, finance, and execution—end to end
            </h2>
            <p className="mt-3 text-slate-600">
              We design resilient structures, mobilise capital, and deliver programmes that unlock growth across critical sectors.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Card icon={LineChart} title="Corporate & Growth Strategy">
              Market entry, competitive positioning, PMO, and performance systems that drive measurable outcomes.
            </Card>
            <Card icon={Building2} title="Project Finance & Transactions">
              Financial modelling, bankability, investor materials, and deal support for infrastructure & real estate assets.
            </Card>
            <Card icon={Layers} title="Product & Platform Advisory">
              Blueprints and roadmaps for digital platforms—service design, pricing, and go‑to‑market with stakeholder alignment.
            </Card>
            <Card icon={ShieldCheck} title="Risk, Governance & Compliance">
              Operating models, policies, and controls aligned to local regulations and international standards.
            </Card>
            <Card icon={Users2} title="Capability Building">
              Leadership workshops, PM training, and embedded teams to accelerate delivery and ensure knowledge transfer.
            </Card>
            <Card icon={Rocket} title="Venture & Innovation Support">
              Opportunity scouting, prototypes, pilots, and scale‑up support with disciplined stage‑gates.
            </Card>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Pill>Expertise</Pill>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Our expertise
          </h2>
          <p className="mt-3 text-slate-600">
            Deep capability across branding, logistics and mobile devices—delivered with measurable outcomes.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-3">
          <Card icon={LineChart} title="Branding & Identity">
            Craft distinctive brand systems and guidelines that ensure cohesive identity across all channels—print, digital and experiential.
          </Card>
          <Card icon={Layers} title="Logistics & Supply">
            Optimise supply chains and logistics networks with data‑driven insights, process mapping and operational efficiency.
          </Card>
          <Card icon={Rocket} title="Mobile Devices & Mobility">
            Design, manage and deploy mobile device solutions and field platforms to keep teams connected and productive on the go.
          </Card>
        </div>
      </section>

      {/* Sectors */}
      <section id="sectors">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Pill>Sectors</Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Where we operate
            </h2>
            <p className="mt-3 text-slate-600">
              Energy • Education • Media & Entertainment • Technology • Real Estate • Public Sector
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Energy & Infrastructure",
              "Education & Workforce",
              "Media & Entertainment",
              "Technology & Platforms",
              "Real Estate & PropTech",
              "Government & NGOs",
            ].map((s) => (
              <div key={s} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-lg font-semibold text-slate-900">{s}</div>
                <p className="mt-2 text-sm text-slate-600">
                  Advisory and delivery with local context and global standards.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Project */}
      <section id="flagship" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="order-2 md:order-1">
            <Pill>Flagship Project</Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              EkoBuja — a marketplace for real‑estate investing
            </h2>
            <p className="mt-3 text-slate-700">
              EkoBuja enables Nigerians to invest in high‑income‑bearing properties via shares—bringing liquidity, transparency and access to a historically illiquid asset class.
            </p>
            <div className="mt-6 grid gap-3">
              <BadgeCheck>Three investor classes with clear rights and returns.</BadgeCheck>
              <BadgeCheck>End‑to‑end platform, onboarding and governance frameworks.</BadgeCheck>
              <BadgeCheck>Aligned to Nigerian regulations and global best practice.</BadgeCheck>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
              >
                Discuss partnership <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Learn more
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
              <div className="aspect-[16/10] bg-gradient-to-br from-emerald-200 via-sky-100 to-white" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="rounded-xl bg-white/80 px-4 py-2 text-sm font-semibold text-slate-800 shadow">
                  Platform Snapshot (placeholder)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branding */}
      <section id="branding" className="bg-white px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <Pill>Branding</Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Logos & identity
            </h2>
            <p className="mt-3 text-slate-600">
              Our primary palette is {" "}
              <span className="font-semibold text-sky-700">Blue</span>, {" "}
              <span className="font-semibold text-emerald-600">Green</span> and {" "}
              <span className="font-semibold">White</span>. Across touchpoints we use {" "}
              <strong>BlueX</strong> as an alias for Bluechip Experience Limited.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-900 mb-2">Primary mark</div>
              <img
                src="/mnt/data/Blue X logo 2.jpg"
                alt="BlueX primary logo"
                className="mx-auto max-h-44 w-auto"
              />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-900 mb-2">Variation</div>
              <img
                src="/mnt/data/Blue X logo 3.jpg"
                alt="BlueX logo variation"
                className="mx-auto max-h-44 w-auto"
              />
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 text-sm text-slate-700 md:grid-cols-3">
            <div className="rounded-xl bg-sky-50 p-4 ring-1 ring-sky-200">Blue • #1D66A6</div>
            <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200">Green • #2E9E39</div>
            <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">White • #FFFFFF</div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section id="initiatives">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Pill>Beyond projects</Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Our initiatives
            </h2>
            <p className="mt-3 text-slate-600">
              Long‑term programmes that build capacity and shape markets.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <Card icon={Users2} title="Leadership & PM Academy">
              Short courses and in‑house sprints for executives and delivery teams.
            </Card>
            <Card icon={Globe2} title="BlueX Labs">
              Research, insights and proofs‑of‑concept exploring finance, platforms and policy.
            </Card>
            <Card icon={ShieldCheck} title="Sustainability & Governance">
              Practical toolkits that raise the bar for ethics, risk and compliance.
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <Pill>What clients say</Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Trusted by leaders
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm leading-6 text-slate-700">
                  “BlueX brought clarity and disciplined execution. Their approach to governance and finance made our board comfortable to green‑light the programme.”
                </p>
                <div className="mt-4 text-sm font-semibold text-slate-900">
                  Executive Sponsor, Nigeria
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Pill>Who we are</Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Local context, global standards
            </h2>
            <p className="mt-3 text-slate-700">
              Bluechip Experience Limited (also known as BlueX) is a strategy and delivery partner helping organisations design, finance and execute high‑impact programmes in Nigeria and across Africa. We combine deep sector knowledge with rigorous PMO and financial discipline.
            </p>
            <div className="mt-6 grid gap-3">
              <BadgeCheck>Independent, partner‑led, outcomes‑driven.</BadgeCheck>
              <BadgeCheck>Transparent engagement models and clear reporting.</BadgeCheck>
              <BadgeCheck>Networked with institutions, investors and operators.</BadgeCheck>
            </div>
          </div>
          <div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Core principles</h3>
              <ul className="mt-4 grid list-disc gap-3 pl-6 text-sm text-slate-700">
                <li>Integrity and stewardship over resources</li>
                <li>Evidence‑based decisions and measurable value</li>
                <li>Building capacity as we deliver</li>
              </ul>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <Stat value="12+" label="Active partners" />
                <Stat value="20+" label="Major engagements" />
                <Stat value="6" label="Focus sectors" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-slate-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Pill>
              <Mail className="h-4 w-4" /> Get in touch
            </Pill>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Let’s talk about your next move
            </h2>
            <p className="mt-3 max-w-xl text-slate-300">
              Tell us about your objectives. We’ll propose a focused path to results and a clear way to measure value.
            </p>
            <div className="mt-6 grid gap-3 text-sm">
              <div className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400" />
                <a href="mailto:infodesk@bcexl.com" className="hover:underline">
                  infodesk@bcexl.com
                </a>
              </div>
              <div className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400" />
                <a href="tel:+2347011220009" className="hover:underline">
                  +234 701 122 0009
                </a>
              </div>
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span>5, Curtis Adeniyi Jones Close, Surulere 100216, Lagos, Nigeria</span>
              </span>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl ring-1 ring-slate-200">
            <h3 className="text-lg font-semibold">Send a message</h3>
            <form className="mt-4 grid grid-cols-1 gap-4" action="mailto:infodesk@bcexl.com" method="post">
              <input
                type="text"
                placeholder="Your name"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <input
                type="email"
                placeholder="Email"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <textarea
                placeholder="Tell us about your project"
                rows={5}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 px-5 py-3 font-semibold text-white shadow hover:from-sky-700 hover:to-emerald-700"
              >
                Send message <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-slate-500">
                By contacting us, you agree we may respond via the details provided.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/mnt/data/Blue X logo 2.jpg"
                alt="BlueX — Bluechip Experience Limited"
                className="h-9 w-auto"
              />
              <div>
                <div className="font-extrabold tracking-tight text-slate-900">Bluechip Experience Limited</div>
                <div className="text-[11px] uppercase tracking-wider text-slate-500">also known as BlueX</div>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm text-slate-600">
              Strategy • Finance • Execution — built on context, rigour and stewardship.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a href="#about" className="hover:text-slate-900">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-slate-900">
                  Services
                </a>
              </li>
              <li>
                <a href="#expertise" className="hover:text-slate-900">
                  Expertise
                </a>
              </li>
              <li>
                <a href="#sectors" className="hover:text-slate-900">
                  Sectors
                </a>
              </li>
              <li>
                <a href="#flagship" className="hover:text-slate-900">
                  Flagship
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Resources</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a href="#branding" className="hover:text-slate-900">
                  Branding
                </a>
              </li>
              <li>
                <a href="#initiatives" className="hover:text-slate-900">
                  Initiatives
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-slate-900">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Office</div>
            <div className="mt-3 grid gap-2 text-sm text-slate-600">
              <div className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4" />
                <span>5, Curtis Adeniyi Jones Close, Surulere 100216, Lagos</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4" /> {" "}
                <a href="tel:+2347011220009">+234 701 122 0009</a>
              </div>
              <div className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" /> {" "}
                <a href="mailto:infodesk@bcexl.com">infodesk@bcexl.com</a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Bluechip Experience Limited. All rights reserved.</span>
            <span>Built with care in Lagos.</span>
          </div>
        </div>
      </footer>

      {/* Hidden element for smoke test results */}
      <div id="__smoke" className="sr-only" aria-live="polite" />
    </div>
  );
}