import Link from "next/link";
import Image from "next/image";
import { AnimateIn } from "@/components/AnimateIn";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

const featuredProjects = [
  {
    id: "heelface",
    title: "HeelFace",
    category: "Consumer · Mobile",
    year: "2025",
    description:
      "A wrestler-first tracking experience that helps fans follow and explore professional wrestlers across promotions — built around how fans actually consume the sport.",
    image: "https://images.unsplash.com/photo-1443683263937-3e377546e8a8?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "UX Design",
    tagBg: "#FDEBEC",
    tagText: "#9F2F2D",
    featured: true,
  },
  {
    id: "nhs-referral",
    title: "NHS Referral Waiting",
    category: "Healthcare · Concept",
    year: "2025",
    description:
      "A navigation concept rethinking how patients experience NHS referral waiting journeys — reducing uncertainty and improving clarity at every touchpoint.",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tag: "Service Design",
    tagBg: "#EDF3EC",
    tagText: "#346538",
    featured: false,
  },
];

const backgroundPillars = [
  {
    domain: "Healthcare Coordination",
    insight:
      "Navigating complex care pathways under pressure taught me how to map systems, spot friction, and advocate for the people caught inside them.",
  },
  {
    domain: "Customer & Education Support",
    insight:
      "Years of frontline service work built a deep instinct for empathy — and a clear understanding that good communication is the foundation of good design.",
  },
  {
    domain: "Digital Media Computing",
    insight:
      "My BSc gave me the technical vocabulary to work across design and development — understanding systems at the level that makes cross-functional work effective.",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section
        className="min-h-dvh flex flex-col justify-center px-6 pt-14"
        aria-label="Introduction"
      >
        <div className="max-w-5xl mx-auto w-full py-24">
          <AnimateIn delay={0.05}>
            <p
              className="text-xs font-mono mb-10 uppercase tracking-widest"
              style={{ color: "var(--color-ink-secondary)" }}
            >
              UX Designer · London, UK · Open to opportunities
            </p>
          </AnimateIn>

          <AnimateIn delay={0.12}>
            <h1
              className="font-editorial text-6xl sm:text-7xl md:text-[88px] lg:text-[104px] mb-10"
              style={{ color: "var(--color-ink)", maxWidth: "14ch" }}
            >
              Designing things that feel{" "}
              <em style={{ fontStyle: "italic" }}>right.</em>
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <p
              className="text-lg leading-loose mb-12"
              style={{
                color: "var(--color-ink-secondary)",
                maxWidth: "46ch",
              }}
            >
              I&apos;m Clive Moyo — a UX designer based in London. My
              background spans healthcare coordination, customer service, and
              education support. That experience taught me how people interact
              with systems under real pressure, and it shapes how I approach
              every design problem.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.28}>
            <div className="flex items-center gap-5">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-transform duration-150 active:scale-[0.98] cursor-pointer"
                style={{
                  backgroundColor: "var(--color-ink)",
                  color: "var(--color-canvas)",
                  borderRadius: "5px",
                }}
              >
                View case studies
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium transition-colors duration-150 cursor-pointer"
                style={{ color: "var(--color-ink-secondary)" }}
              >
                About me
              </Link>
            </div>
          </AnimateIn>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 70% 30%, rgba(0,0,0,0.018) 0%, transparent 70%)",
          }}
        />
      </section>

      {/* ── Divider ───────────────────────────────────────────────── */}
      <div
        className="max-w-5xl mx-auto px-6"
        style={{ borderTop: "1px solid var(--color-border)" }}
        role="separator"
      />

      {/* ── Background bridge ─────────────────────────────────────── */}
      <section
        className="px-6 py-24"
        aria-labelledby="background-heading"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-end">
            <AnimateIn>
              <h2
                className="font-editorial text-4xl sm:text-5xl"
                id="background-heading"
                style={{ color: "var(--color-ink)" }}
              >
                A different kind of{" "}
                <em style={{ fontStyle: "italic" }}>foundation.</em>
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <p
                className="text-base leading-loose"
                style={{ color: "var(--color-ink-secondary)" }}
              >
                Before design tools, I worked in roles built entirely around
                understanding people — coordinating care, supporting students,
                resolving problems under pressure. The gap between how systems
                are designed and how people actually use them was visible to
                me every day. I moved into UX to close it.
              </p>
            </AnimateIn>
          </div>

          {/* Three-pillar grid */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-px"
            style={{ backgroundColor: "var(--color-border)" }}
          >
            {backgroundPillars.map((pillar, index) => (
              <AnimateIn key={pillar.domain} delay={index * 0.07}>
                <div
                  className="p-8"
                  style={{ backgroundColor: "var(--color-canvas)" }}
                >
                  <p
                    className="text-xs font-mono uppercase tracking-widest mb-4"
                    style={{ color: "var(--color-ink-tertiary)" }}
                  >
                    {pillar.domain}
                  </p>
                  <p
                    className="text-sm leading-loose"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {pillar.insight}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ───────────────────────────────────────────────── */}
      <div
        className="max-w-5xl mx-auto px-6"
        style={{ borderTop: "1px solid var(--color-border)" }}
        role="separator"
      />

      {/* ── Featured Work ─────────────────────────────────────────── */}
      <section className="px-6 py-24" aria-labelledby="work-heading">
        <div className="max-w-5xl mx-auto">
          <AnimateIn>
            <div className="flex items-end justify-between mb-14">
              <h2
                className="font-editorial text-4xl sm:text-5xl"
                id="work-heading"
                style={{ color: "var(--color-ink)" }}
              >
                Featured work
              </h2>
              <Link
                href="/work"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm transition-colors duration-150 cursor-pointer"
                style={{ color: "var(--color-ink-secondary)" }}
              >
                All case studies
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </AnimateIn>

          {/* Project cards */}
          <div className="flex flex-col gap-px" style={{ backgroundColor: "var(--color-border)" }}>
            {featuredProjects.map((project, index) => (
              <AnimateIn key={project.id} delay={index * 0.08}>
                <Link
                  href={`/work/case-studies/${project.id}`}
                  className="group block p-8 transition-colors duration-200 cursor-pointer"
                  style={{ backgroundColor: "var(--color-canvas)" }}
                  aria-label={`${project.title} — ${project.category} case study`}
                >
                  {/* Image */}
                  <div
                    className="relative overflow-hidden mb-6"
                    style={{
                      borderRadius: "8px",
                      backgroundColor: "var(--color-surface)",
                      aspectRatio: "16/7",
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} project preview`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 1024px"
                      priority={index === 0}
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <span
                          className="text-xs font-medium uppercase tracking-widest px-2.5 py-1"
                          style={{
                            backgroundColor: project.tagBg,
                            color: project.tagText,
                            borderRadius: "9999px",
                          }}
                        >
                          {project.tag}
                        </span>
                        <span
                          className="text-xs font-mono"
                          style={{ color: "var(--color-ink-tertiary)" }}
                        >
                          {project.year}
                        </span>
                        <span
                          className="text-xs"
                          style={{ color: "var(--color-ink-tertiary)" }}
                        >
                          {project.category}
                        </span>
                      </div>
                      <h3
                        className="text-xl font-medium mb-1.5"
                        style={{ color: "var(--color-ink)" }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{
                          color: "var(--color-ink-secondary)",
                          maxWidth: "60ch",
                        }}
                      >
                        {project.description}
                      </p>
                    </div>
                    <ArrowRight
                      size={18}
                      className="mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: "var(--color-ink-tertiary)" }}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn className="mt-8 sm:hidden">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm cursor-pointer"
              style={{ color: "var(--color-ink-secondary)" }}
            >
              All case studies
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </AnimateIn>
        </div>
      </section>

      {/* ── Approach statement ────────────────────────────────────── */}
      <section
        className="px-6 py-24"
        style={{ backgroundColor: "var(--color-surface)" }}
        aria-labelledby="approach-heading"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <h2
                className="font-editorial text-4xl sm:text-5xl"
                id="approach-heading"
                style={{ color: "var(--color-ink)" }}
              >
                Research first.{" "}
                <em style={{ fontStyle: "italic" }}>Always.</em>
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <p
                className="text-base leading-loose mb-8"
                style={{ color: "var(--color-ink-secondary)" }}
              >
                I believe the most important work in design happens before
                you open a design tool. Understanding context, asking the
                right questions, and staying close to the people you&apos;re
                designing for — that&apos;s where the real leverage is. The
                pixels come after.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer transition-colors duration-150"
                style={{ color: "var(--color-ink)" }}
              >
                More about my approach
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
