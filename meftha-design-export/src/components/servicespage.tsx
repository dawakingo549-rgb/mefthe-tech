
import React from "react";
import {
  ArrowUpRight,
  Code2,
  Palette,
  Layers3,
  Megaphone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

type ServicesPageProps = {
  onBackHome?: () => void;
};

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "We build fast, responsive and modern websites that transform your ideas into digital experiences and help your business grow.",
    icon: Code2,
    tags: ["Websites", "Web Applications", "Responsive Design"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "We create intuitive, attractive and user-centered interfaces that make digital products easier, more engaging and enjoyable to use.",
    icon: Palette,
    tags: ["User Research", "Interface Design", "Prototyping"],
  },
  {
    number: "03",
    title: "Digital Solutions",
    description:
      "We use technology to solve real business challenges through digital systems, automation and customized solutions.",
    icon: Layers3,
    tags: ["Digital Systems", "Automation", "Consulting"],
  },
  {
    number: "04",
    title: "Branding & Identity",
    description:
      "We build memorable brand identities that communicate your vision, strengthen your presence and connect with your audience.",
    icon: Megaphone,
    tags: ["Brand Identity", "Visual Design", "Brand Strategy"],
  },
];

export default function ServicesPage({
  onBackHome,
}: ServicesPageProps) {
  return (
    <main className="min-h-screen bg-[#090d10] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#090d10] via-[#090d10]/90 to-[#090d10]/40" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
          {onBackHome && (
            <button
              onClick={onBackHome}
              className="mb-12 inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-[#b8ff65]"
            >
              <ArrowRight className="h-4 w-4 rotate-180" />
              Back to Home
            </button>
          )}

          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#b8ff65]" />
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#b8ff65]">
              What We Do
            </span>
          </div>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Technology that
            <br />
            <span className="text-[#b8ff65]">moves you forward.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65 md:text-xl">
            We combine creativity, technology and strategy to build
            digital experiences that empower businesses and turn
            ideas into reality.
          </p>

          <a
            href="#our-services"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#b8ff65] px-7 py-4 font-semibold text-[#090d10] transition hover:bg-white"
          >
            Explore Our Services
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>

        <div className="pointer-events-none absolute bottom-0 right-0 hidden select-none md:block">
          <div className="translate-x-10 translate-y-10 text-[220px] font-black leading-none text-white/[0.025]">
            M
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section
        id="our-services"
        className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-24"
      >
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#b8ff65]">
              Our Expertise
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Solutions built
              <br />
              <span className="text-white/45">around your vision.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-white/60 md:justify-self-end">
            Every project is an opportunity to make something meaningful.
            Our services bring design, technology and strategy together
            to help individuals, startups and organizations achieve
            their goals.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#12181d] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#b8ff65]/50 md:p-10"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b8ff65]/10 text-[#b8ff65]">
                    <Icon className="h-7 w-7" />
                  </div>

                  <span className="text-sm font-medium text-white/25">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-bold md:text-3xl">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-lg leading-7 text-white/60">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="text-sm text-white/45">
                    Discover possibilities
                  </span>

                  <ArrowUpRight className="h-5 w-5 text-[#b8ff65] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* APPROACH */}
      <section className="border-y border-white/10 bg-[#11171b]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#b8ff65]">
              Our Approach
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              From idea
              <br />
              to impact.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-white/60">
              We believe the best digital solutions start with understanding
              the people, the challenge and the vision behind every project.
            </p>
          </div>

          <div className="space-y-6">
            {[
              "Understand your goals and challenges",
              "Design a strategy that fits your vision",
              "Build with creativity and technology",
              "Deliver, improve and grow together",
            ].map((step, index) => (
              <div
                key={step}
                className="flex gap-4 rounded-2xl border border-white/10 bg-[#090d10] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b8ff65]/10 text-[#b8ff65]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>

                <div>
                  <p className="mb-1 text-xs uppercase tracking-wider text-white/35">
                    Step 0{index + 1}
                  </p>
                  <p className="font-medium text-white/90">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#b8ff65] p-10 text-[#090d10] md:p-16">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[40px] border-black/[0.05]" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">
              Let's Build Something
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
              Your next idea deserves to become reality.
            </h2>

            <p className="mt-6 max-w-xl leading-7 text-black/65">
              Let's work together to create a digital experience that
              makes a difference.
            </p>

            <a
              href="mailto:info@mefthatech.com"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#090d10] px-7 py-4 font-semibold text-white transition hover:bg-[#20272b]"
            >
              Start a Conversation
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/40">
        <p>© Meftha Tach. Technology, creativity and innovation.</p>
      </footer>
    </main>
  );
}
