import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/metshore-logo.png";
import heroSkyline from "@/assets/hero-skyline.jpg";
import aboutTeam from "@/assets/about-team.jpg";
import whyTowers from "@/assets/why-towers.jpg";
import contactOffice from "@/assets/contact-office.jpg";
import {
  Cpu,
  Headset,
  Bot,
  Code2,
  Cloud,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Target,
  Handshake,
  Zap,
  Eye,
  Rocket,
  Compass,
  Gauge,
  HeartHandshake,
  Scale,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Metshore Solutions — Built to Solve. Driven to Grow." },
      {
        name: "description",
        content:
          "Metshore Solutions is a US-based technology and business solutions company turning complex challenges into clear, actionable results.",
      },
      { property: "og:title", content: "Metshore Solutions" },
      {
        property: "og:description",
        content: "US-based technology and business solutions. Built to solve. Driven to grow.",
      },
    ],
  }),
});

const services = [
  { icon: Compass, title: "IT Consulting & Strategy", desc: "Helping businesses make smart technology decisions — from infrastructure planning to digital transformation roadmaps." },
  { icon: Headset, title: "Managed IT Support", desc: "Ongoing IT management so your team can focus on the business, not the technology keeping it running." },
  { icon: Bot, title: "AI & Automation Solutions", desc: "Identifying and implementing AI tools and automated workflows that save time, reduce costs, and unlock growth." },
  { icon: Code2, title: "Web & Software Development", desc: "Custom-built digital tools, platforms, and websites designed for your specific business needs and audience." },
  { icon: Cloud, title: "Cloud Migration & Setup", desc: "Seamless transitions to cloud environments that improve flexibility, security, and scalability for your organization." },
  { icon: ShieldCheck, title: "Cybersecurity Assessments", desc: "Identifying vulnerabilities and building a stronger security posture to protect your business and your clients." },
];

const values = [
  { icon: Target, title: "Results First", desc: "We measure our success by yours. Every engagement is oriented around clear outcomes — not billable hours or abstract deliverables." },
  { icon: Handshake, title: "True Partnership", desc: "We work alongside our clients and collaborators as invested partners — bringing our full attention, expertise, and commitment to every project." },
  { icon: Zap, title: "Agile & Adaptive", desc: "Technology and business move fast. We are built to move with them — pivoting quickly, iterating constantly, and always staying ahead of the curve." },
  { icon: Eye, title: "Honest Clarity", desc: "No jargon. No overpromising. We tell you what you need to hear, give you a clear plan, and deliver on it with full transparency." },
  { icon: Rocket, title: "Built to Scale", desc: "Everything we build — for our clients and ourselves — is designed with growth in mind. We think long-term, even when solving short-term problems." },
  { icon: Cpu, title: "Opportunity Driven", desc: "We see potential where others see complexity. From technology to real estate, we pursue high-value opportunities with discipline and creativity." },
];

const whyUs = [
  { icon: Gauge, title: "Lean & Responsive", desc: "No layers of bureaucracy. You work directly with the people doing the work, which means faster decisions and better results." },
  { icon: Scale, title: "Honest About Fit", desc: "If we are not the right match for your challenge, we will tell you. We only take on engagements where we can genuinely add value." },
  { icon: HeartHandshake, title: "Long-Term Mindset", desc: "We are building a multi-venture company with deep roots — which means every client relationship is a relationship we intend to keep." },
  { icon: Users, title: "SMB Specialists", desc: "We understand the constraints and ambitions of small and mid-size businesses because that is exactly who we are built to serve." },
];

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-3 shrink-0">
          <img src={logo} alt="Metshore Solutions" className="h-8 sm:h-10 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-9 text-sm text-charcoal">
          <a href="#about" className="hover:text-navy transition-colors">About</a>
          <a href="#mission" className="hover:text-navy transition-colors">Values</a>
          <a href="#services" className="hover:text-navy transition-colors">Services</a>
          <a href="#why" className="hover:text-navy transition-colors">Why Us</a>
          <a href="#contact" className="hover:text-navy transition-colors">Contact</a>
        </nav>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-navy text-navy-foreground px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium hover:bg-navy/90 transition-colors shadow-soft whitespace-nowrap"
        >
          <span className="hidden sm:inline">Partner With Us</span>
          <span className="sm:hidden">Contact</span>
          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-20 sm:pt-32 sm:pb-28 lg:pt-44 lg:pb-40 overflow-hidden bg-navy">
      <img
        src={heroSkyline}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/30" />
      <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-gold/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Solve · Grow · Succeed
          </span>
          <h1 className="mt-6 sm:mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white text-balance leading-[1.05]">
            Built to <span className="italic text-gold">Solve.</span> Driven to <span className="italic text-gold">Grow.</span>
          </h1>
          <p className="mt-5 sm:mt-7 max-w-2xl text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed">
            We are a US-based technology and business solutions company committed to turning
            complex challenges into clear, actionable results for our clients and partners.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold tracking-wide shadow-gold hover:opacity-95 transition"
            >
              Partner With Us <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 text-white px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-medium hover:bg-white/10 transition"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-14 sm:mt-20 grid grid-cols-3 max-w-2xl gap-4 sm:gap-8 border-t border-white/10 pt-8 sm:pt-10">
            {[
              { k: "US Based", v: "Nationwide reach" },
              { k: "SMB Focused", v: "Built for your scale" },
              { k: "Tech + Multi-Sector", v: "Broad expertise" },
            ].map((s) => (
              <div key={s.k}>
                <div className="font-display text-lg sm:text-2xl lg:text-3xl text-gold">{s.k}</div>
                <div className="mt-1 text-xs sm:text-sm text-white/60">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Who We Are</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight">
            A new kind of solutions company.
          </h2>
          <div className="mt-8 sm:mt-10 relative">
            <div className="absolute -inset-4 bg-gradient-gold opacity-20 rounded-2xl blur-2xl" />
            <img
              src={aboutTeam}
              alt="Metshore Solutions team collaborating on technology strategy"
              loading="lazy"
              width={1280}
              height={960}
              className="relative rounded-2xl shadow-elegant w-full h-auto object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-base sm:text-lg text-charcoal leading-relaxed">
          <p>
            Metshore Solutions was founded on a simple belief: that great businesses are built by
            solving real problems with the right expertise and the right partners at the right time.
          </p>
          <p>
            We are a technology consulting and solutions firm serving businesses across the United
            States. We bring together skilled professionals, strategic thinking, and hands-on
            execution to help our clients adopt, optimize, and leverage technology — without the
            complexity or the corporate overhead.
          </p>
          <p className="font-medium text-navy">
            We are not just a vendor. We are an invested partner in your growth.
          </p>
          <blockquote className="border-l-2 border-gold pl-5 italic text-charcoal/80">
            “We don't just offer solutions — we commit to outcomes. Every client relationship is a
            partnership built on trust, transparency, and results.”
          </blockquote>
          <div className="flex items-center gap-4 pt-2">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground">
              Solve · Grow · Succeed
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section id="mission" className="py-20 sm:py-28 lg:py-36 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Mission, Vision & Values</span>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-6xl text-navy leading-[1.1] text-balance">
            What we stand for, every day.
          </h2>
          <p className="mt-6 sm:mt-8 text-base sm:text-lg text-charcoal/80 max-w-3xl mx-auto leading-relaxed">
            To empower businesses with practical, scalable solutions that solve real problems and
            deliver measurable results — starting with technology and expanding into the
            opportunities of tomorrow.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden shadow-soft">
          {values.map((v) => (
            <div
              key={v.title}
              className="group relative bg-card p-7 sm:p-10 transition-colors hover:bg-background"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-navy-foreground group-hover:bg-gradient-gold group-hover:text-gold-foreground transition-colors">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl text-navy">{v.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-charcoal/75 leading-relaxed">{v.desc}</p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-gold transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Our Services</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight">
              Practical technology and business solutions.
            </h2>
          </div>
          <p className="text-charcoal/80 max-w-md">
            We deliver practical technology and business solutions tailored to where you are and
            where you want to go.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden shadow-soft">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative bg-card p-7 sm:p-10 transition-colors hover:bg-secondary"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-navy-foreground group-hover:bg-gradient-gold group-hover:text-gold-foreground transition-colors">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl text-navy">{s.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-charcoal/75 leading-relaxed">{s.desc}</p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-gold transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-28 lg:py-36 bg-gradient-navy text-white relative overflow-hidden">
      <img
        src={whyTowers}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
      <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Why Metshore</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            The difference you'll feel.
          </h2>
        </div>

        <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8">
          {whyUs.map((w) => (
            <div key={w.title} className="border-t border-white/15 pt-6 sm:pt-7">
              <w.icon className="h-7 w-7 text-gold" />
              <h3 className="mt-5 text-lg sm:text-xl text-white">{w.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>

        <blockquote className="relative mt-16 sm:mt-20 max-w-4xl mx-auto text-center">
          <div className="text-gold text-5xl font-display leading-none">“</div>
          <p className="mt-2 text-xl sm:text-2xl lg:text-3xl text-white/90 leading-snug italic font-light text-balance">
            Small businesses deserve enterprise-grade thinking without enterprise-grade complexity.
            That is the gap Metshore Solutions was built to close.
          </p>
        </blockquote>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="rounded-2xl sm:rounded-3xl bg-card shadow-elegant border border-border overflow-hidden grid lg:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-14 bg-gradient-navy text-white">
            <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Get In Touch</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance">
              Let's Build Something Together.
            </h2>
            <p className="mt-5 sm:mt-6 text-sm sm:text-base text-white/75 leading-relaxed">
              Whether you're scoping a new project, evaluating your tech stack, or looking for a
              long-term technology partner — we'd like to hear from you.
            </p>

            <div className="mt-8 sm:mt-10 space-y-4 sm:space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <div className="text-sm sm:text-base text-white/85">306 W Redwood St Ste 201, Baltimore, MD 21201</div>
              </div>
              <a href="tel:8886563874" className="flex items-start gap-4 hover:text-gold transition-colors">
                <Phone className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <div className="text-sm sm:text-base text-white/85">888-656-3874</div>
              </a>
              <a href="mailto:contact@metshoresolutions.com" className="flex items-start gap-4 hover:text-gold transition-colors">
                <Mail className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <div className="text-sm sm:text-base text-white/85 break-all">contact@metshoresolutions.com</div>
              </a>
            </div>
          </div>

          <div className="relative p-7 sm:p-10 lg:p-14 flex flex-col justify-center overflow-hidden min-h-[280px]">
            <img
              src={contactOffice}
              alt="Modern downtown Baltimore office building"
              loading="lazy"
              width={1280}
              height={960}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-card/85 backdrop-blur-sm" />
            <div className="relative">
              <h3 className="text-xl sm:text-2xl text-navy">Start the conversation.</h3>
              <p className="mt-3 text-sm sm:text-base text-charcoal/80">
                Send us a note and a member of our team will respond within one business day.
              </p>
              <a
                href="mailto:contact@metshoresolutions.com"
                className="mt-7 sm:mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-navy text-navy-foreground px-7 py-3.5 sm:py-4 text-sm font-semibold tracking-wide hover:bg-navy/90 transition shadow-soft"
              >
                Contact Us <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:8886563874"
                className="mt-3 sm:mt-4 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-border text-navy px-7 py-3.5 sm:py-4 text-sm font-semibold tracking-wide hover:bg-secondary transition sm:ml-3"
              >
                Call 888-656-3874
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Metshore Solutions" className="h-10 sm:h-12 w-auto" />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/65 max-w-xs">
            US-based technology and business solutions. Built to solve. Driven to grow.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Contact</div>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" /><span>306 W Redwood St Ste 201, Baltimore, MD 21201</span></li>
            <li className="flex gap-3"><Phone className="h-4 w-4 text-gold mt-0.5 shrink-0" /><span>888-656-3874</span></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-gold mt-0.5 shrink-0" /><span className="break-all">contact@metshoresolutions.com</span></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Explore</div>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li><a href="#about" className="hover:text-gold">About</a></li>
            <li><a href="#mission" className="hover:text-gold">Values</a></li>
            <li><a href="#services" className="hover:text-gold">Services</a></li>
            <li><a href="#why" className="hover:text-gold">Why Us</a></li>
            <li><a href="#contact" className="hover:text-gold">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-6 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-3">
          <div>© {new Date().getFullYear()} Metshore Solutions. All rights reserved.</div>
          <div>
            Developed by{" "}
            <a
              href="https://hfdesignsllc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              HF Designs LLC
            </a>
          </div>
          <div className="tracking-[0.2em] uppercase">Solve · Grow · Succeed</div>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <About />
      <Mission />
      <Services />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  );
}
