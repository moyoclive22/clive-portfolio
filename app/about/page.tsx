import type { Metadata } from "next";
import Link from "next/link";
import { AnimateIn } from "@/components/AnimateIn";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "About — Clive Moyo",
  description:
    "UX designer based in London, transitioning from healthcare coordination and education support into product design. BSc Digital Media Computing.",
};

const journey = [
  {
    period: "Foundation",
    domain: "BSc Digital Media Computing",
    narrative:
      "My degree introduced me to how digital products are built — the logic behind interfaces, the relationship between technology and people, and how design decisions shape experience. It gave me a technical vocabulary and a lasting curiosity about how things work.",
  },
  {
    period: "Discovery",
    domain: "Healthcare Coordination & Administration",
    narrative:
      "Working inside healthcare systems put me directly at the point where processes meet people. I saw how unclear communication causes anxiety, how poor information design creates confusion, and how much it matters to get those things right. I became very good at navigating complexity on behalf of others.",
  },
  {
    period: "Depth",
    domain: "Customer Service & Education Support",
    narrative:
      "Supporting students and customers across different contexts taught me to read a room — to understand what someone actually needs versus what they're asking for. I adapted how I communicated depending on who I was with. That instinct is central to how I think about design.",
  },
  {
    period: "Now",
    domain: "Transition into UX Design",
    narrative:
      "I realised I had spent years advocating for people inside systems — and that UX design was the discipline that formalised exactly that work. I started studying design practice, building case studies, and developing the craft to match the perspective I already had.",
  },
];

const principles = [
  {
    label: "Start with the person",
    text: "Before I think about layouts or flows, I try to understand the context someone is operating in — their goals, constraints, and the pressure they're under. The design comes after.",
  },
  {
    label: "Question what's obvious",
    text: "The first solution is usually the most assumed one. I try to stay in the problem longer than feels comfortable, because that's where the more honest answers tend to live.",
  },
  {
    label: "Clarity is the craft",
    text: "Complexity in an interface is usually a design failure. My aim is to make things feel simple — not because they're easy, but because the hard work has been done on the user's behalf.",
  },
];

const tools = [
  { name: "Figma", category: "Design" },
  { name: "FigJam", category: "Workshops" },
  { name: "Miro", category: "Research" },
  { name: "Notion", category: "Organisation" },
  { name: "Maze", category: "Testing" },
  { name: "HTML & CSS", category: "Code" },
];

export default function AboutPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="max-w-5xl mx-auto">

        {/* ── Introduction ──────────────────────────────────────── */}
        <section aria-labelledby="intro-heading" className="mb-24">
          <AnimateIn delay={0.05}>
            <p
              className="text-xs font-mono uppercase tracking-widest mb-8"
              style={{ color: "var(--color-ink-secondary)" }}
            >
              About
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <AnimateIn delay={0.1}>
                <h1
                  className="font-editorial text-5xl sm:text-6xl md:text-7xl mb-10"
                  id="intro-heading"
                  style={{ color: "var(--color-ink)" }}
                >
                  Clive Moyo
                </h1>
              </AnimateIn>
              <AnimateIn delay={0.18}>
                <p
                  className="text-base leading-loose mb-6"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  I&apos;m a UX designer based in London, transitioning into
                  the field from a background in healthcare coordination,
                  customer service, and education support. I hold a BSc in
                  Digital Media Computing, which first introduced me to the
                  relationship between technology, people, and experience.
                </p>
              </AnimateIn>
              <AnimateIn delay={0.24}>
                <p
                  className="text-base leading-loose"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  What draws me to UX is the same thing that ran through
                  every role I&apos;ve had: the work of understanding what
                  someone actually needs, and removing what stands between
                  them and it. I&apos;m now building the design practice to
                  do that work formally.
                </p>
              </AnimateIn>
            </div>

            {/* Right column — pull quote */}
            <AnimateIn delay={0.2}>
              <div
                className="p-8 md:p-10"
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "12px",
                }}
              >
                <p
                  className="font-editorial text-2xl sm:text-3xl mb-6 leading-snug"
                  style={{
                    color: "var(--color-ink)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  &ldquo;I spent years advocating for people inside systems.
                  UX design is the discipline that formalises exactly that
                  work.&rdquo;
                </p>
                <p
                  className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  On why UX
                </p>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ── Divider ───────────────────────────────────────────── */}
        <div
          className="mb-24"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        {/* ── Journey ───────────────────────────────────────────── */}
        <section aria-labelledby="journey-heading" className="mb-24">
          <AnimateIn>
            <h2
              className="font-editorial text-4xl sm:text-5xl mb-14"
              id="journey-heading"
              style={{ color: "var(--color-ink)" }}
            >
              The path here.
            </h2>
          </AnimateIn>

          <div className="flex flex-col">
            {journey.map((step, index) => (
              <AnimateIn key={step.domain} delay={index * 0.06}>
                <div
                  className="py-10 grid grid-cols-1 sm:grid-cols-4 gap-6"
                  style={{ borderTop: "1px solid var(--color-border)" }}
                >
                  {/* Left: period label */}
                  <div className="sm:col-span-1">
                    <span
                      className="text-xs font-mono uppercase tracking-widest"
                      style={{ color: "var(--color-ink-tertiary)" }}
                    >
                      {step.period}
                    </span>
                  </div>

                  {/* Right: domain + narrative */}
                  <div className="sm:col-span-3">
                    <p
                      className="text-base font-medium mb-3"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {step.domain}
                    </p>
                    <p
                      className="text-sm leading-loose"
                      style={{
                        color: "var(--color-ink-secondary)",
                        maxWidth: "56ch",
                      }}
                    >
                      {step.narrative}
                    </p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </section>

        {/* ── Divider ───────────────────────────────────────────── */}
        <div
          className="mb-24"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        {/* ── Design approach ───────────────────────────────────── */}
        <section aria-labelledby="approach-heading" className="mb-24">
          <AnimateIn>
            <h2
              className="font-editorial text-4xl sm:text-5xl mb-14"
              id="approach-heading"
              style={{ color: "var(--color-ink)" }}
            >
              How I approach design.
            </h2>
          </AnimateIn>

          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-px"
            style={{ backgroundColor: "var(--color-border)" }}
          >
            {principles.map((principle, index) => (
              <AnimateIn key={principle.label} delay={index * 0.07}>
                <div
                  className="p-8"
                  style={{ backgroundColor: "var(--color-canvas)" }}
                >
                  <p
                    className="text-sm font-medium mb-3"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {principle.label}
                  </p>
                  <p
                    className="text-sm leading-loose"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {principle.text}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </section>

        {/* ── Divider ───────────────────────────────────────────── */}
        <div
          className="mb-24"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        {/* ── Current focus ─────────────────────────────────────── */}
        <section aria-labelledby="focus-heading" className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <AnimateIn>
              <h2
                className="font-editorial text-4xl sm:text-5xl"
                id="focus-heading"
                style={{ color: "var(--color-ink)" }}
              >
                Right now.
              </h2>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <div>
                <p
                  className="text-base leading-loose mb-6"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  I&apos;m actively building my design practice through
                  self-directed learning and hands-on case studies. My current
                  focus is on developing strong research and interaction design
                  skills — working through real problems, not just exercises.
                </p>
                <p
                  className="text-base leading-loose mb-10"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  I&apos;m looking for my first junior UX, UI, or product
                  design role — ideally in a team where I can contribute
                  meaningfully from day one while continuing to grow. UK or
                  remote-first environments are where I&apos;m focused.
                </p>

                {/* What I'm doing now — mini checklist */}
                <ul
                  className="flex flex-col gap-3"
                  aria-label="Current activities"
                  role="list"
                >
                  {[
                    "Building UX case studies from real problems",
                    "Practising in Figma daily",
                    "Studying interaction design and usability principles",
                    "Open to junior UX, UI, and researcher roles",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: "var(--color-ink-secondary)" }}
                    >
                      <span
                        className="mt-1.5 shrink-0 w-1 h-1 rounded-full"
                        style={{ backgroundColor: "var(--color-ink-tertiary)" }}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ── Divider ───────────────────────────────────────────── */}
        <div
          className="mb-24"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        {/* ── Tools ─────────────────────────────────────────────── */}
        <section aria-labelledby="tools-heading" className="mb-24">
          <AnimateIn>
            <div className="flex items-end justify-between mb-10">
              <h2
                className="font-editorial text-4xl sm:text-5xl"
                id="tools-heading"
                style={{ color: "var(--color-ink)" }}
              >
                Tools & skills.
              </h2>
              <p
                className="text-xs font-mono hidden sm:block"
                style={{ color: "var(--color-ink-tertiary)" }}
              >
                Currently learning
              </p>
            </div>
          </AnimateIn>

          <div className="flex flex-wrap gap-2.5">
            {tools.map((tool, index) => (
              <AnimateIn key={tool.name} delay={index * 0.04}>
                <div
                  className="flex items-center gap-2.5 px-4 py-2.5"
                  style={{
                    border: "1px solid var(--color-border)",
                    borderRadius: "6px",
                    backgroundColor: "var(--color-surface)",
                  }}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {tool.name}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "var(--color-ink-tertiary)" }}
                  >
                    {tool.category}
                  </span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────── */}
        <AnimateIn>
          <div
            className="p-10 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "12px",
            }}
          >
            <div>
              <h3
                className="font-editorial text-3xl sm:text-4xl mb-3"
                style={{ color: "var(--color-ink)" }}
              >
                Open to opportunities.
              </h3>
              <p
                className="text-sm leading-loose"
                style={{
                  color: "var(--color-ink-secondary)",
                  maxWidth: "42ch",
                }}
              >
                I&apos;m actively looking for junior UX, UI, and product design
                roles in the UK or remote. If you think there&apos;s a fit,
                I&apos;d love to hear from you.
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
              <ArrowRight size={13} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </AnimateIn>

      </div>
    </div>
  );
}
