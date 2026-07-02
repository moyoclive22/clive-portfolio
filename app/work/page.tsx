import type { Metadata } from "next";
import Link from "next/link";
import { AnimateIn } from "@/components/AnimateIn";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Work — Clive Moyo",
  description:
    "Concept UX case studies exploring digital experiences, user needs, and problem-solving.",
};

const caseStudies = [
  {
    index: "01",
    id: "heelface",
    title: "HeelFace",
    description:
      "A concept exploring how dedicated wrestling fans could discover, follow, and engage with wrestlers across multiple promotions — built around how fans actually organise their interest, not how promotions present their content.",
    focus: [
      "UX Research",
      "Information Architecture",
      "Usability Testing",
      "Product Design",
    ],
    year: "2025",
    tagBg: "#FDEBEC",
    tagText: "#9F2F2D",
    href: "/work/case-studies/heelface",
    imageSrc: "/case-studies/heelface/images/my_wrestlers.png",
    imagePanelBg: "#13181C",
    imageAlt:
      "HeelFace — My Wrestlers screen showing a list of followed wrestlers with status updates",
  },
  {
    index: "02",
    id: "nhs-referral",
    title: "NHS Referral Waiting",
    description:
      "A healthcare concept exploring how patients could better understand where they are in an NHS referral waiting journey — reducing uncertainty and making the process legible rather than opaque.",
    focus: [
      "Healthcare UX",
      "Service Design",
      "User Research",
      "Information Design",
    ],
    year: "2025",
    tagBg: "#EDF3EC",
    tagText: "#346538",
    href: "/work/case-studies/nhs-referral",
    imageSrc: "/case-studies/nhs-referral/images/nhs_gap_map.svg",
    imagePanelBg: "#EEF1F0",
    imageAlt:
      "NHS referral waiting — gap map showing where system reality and patient perception diverge",
  },
];

export default function WorkPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="max-w-5xl mx-auto">

        {/* ── Header ── */}
        <AnimateIn>
          <p
            className="text-xs font-mono uppercase tracking-widest mb-6"
            style={{ color: "var(--color-ink-secondary)" }}
          >
            Selected work · 2025
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h1
            className="font-editorial text-5xl sm:text-6xl md:text-7xl mb-8"
            style={{ color: "var(--color-ink)", maxWidth: "22ch" }}
          >
            Exploring digital experiences and user needs.
          </h1>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p
            className="text-base leading-loose mb-16"
            style={{ color: "var(--color-ink-secondary)", maxWidth: "56ch" }}
          >
            These are concept case studies — self-directed projects built to
            develop my UX practice. Each one is research-led and designed to
            demonstrate thinking, not to claim real-world impact.
          </p>
        </AnimateIn>

        <div
          className="mb-16"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        {/* ── Case study cards ── */}
        <div
          className="flex flex-col gap-px"
          style={{ backgroundColor: "var(--color-border)" }}
        >
          {caseStudies.map((project, index) => (
            <AnimateIn key={project.id} delay={index * 0.07}>
              <article style={{ backgroundColor: "var(--color-canvas)" }}>

                {/* Image panel */}
                <div
                  className="w-full flex items-center justify-center overflow-hidden"
                  style={{
                    backgroundColor: project.imagePanelBg,
                    minHeight: "280px",
                    maxHeight: "480px",
                    height: "38vw",
                  }}
                >
                  <img
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center top",
                      display: "block",
                    }}
                  />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-10">
                  <div className="flex items-start justify-between gap-6 mb-6">
                    <div className="flex items-center gap-4">
                      <span
                        className="text-xs font-mono"
                        style={{ color: "var(--color-ink-tertiary)" }}
                      >
                        {project.index}
                      </span>
                      <span
                        className="text-xs font-medium uppercase tracking-widest px-2.5 py-1"
                        style={{
                          backgroundColor: project.tagBg,
                          color: project.tagText,
                          borderRadius: "9999px",
                        }}
                      >
                        Concept Case Study
                      </span>
                    </div>
                    <span
                      className="text-xs font-mono"
                      style={{ color: "var(--color-ink-tertiary)" }}
                    >
                      {project.year}
                    </span>
                  </div>

                  <h2
                    className="font-editorial text-4xl sm:text-5xl mb-4"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {project.title}
                  </h2>

                  <p
                    className="text-base leading-loose mb-8"
                    style={{
                      color: "var(--color-ink-secondary)",
                      maxWidth: "60ch",
                    }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.focus.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1.5"
                        style={{
                          border: "1px solid var(--color-border)",
                          borderRadius: "4px",
                          color: "var(--color-ink-secondary)",
                          backgroundColor: "var(--color-surface)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150 cursor-pointer"
                    style={{ color: "var(--color-ink)" }}
                  >
                    Read case study
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </AnimateIn>
          ))}
        </div>

        {/* ── CTA ── */}
        <AnimateIn delay={0.1}>
          <div
            className="mt-px p-12 flex flex-col sm:flex-row items-center justify-between gap-8"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderTop: "none",
            }}
          >
            <div>
              <p
                className="font-editorial text-3xl sm:text-4xl mb-2"
                style={{ color: "var(--color-ink)" }}
              >
                Open to junior UX roles.
              </p>
              <p
                className="text-sm leading-loose"
                style={{ color: "var(--color-ink-secondary)", maxWidth: "44ch" }}
              >
                I&apos;m actively looking for my first UX, UI, or product design
                role in the UK or remote.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium shrink-0 transition-transform duration-150 active:scale-[0.98] cursor-pointer"
              style={{
                backgroundColor: "var(--color-ink)",
                color: "var(--color-canvas)",
                borderRadius: "5px",
              }}
            >
              Get in touch
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </AnimateIn>

      </div>
    </div>
  );
}
