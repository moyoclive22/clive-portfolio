import type { Metadata } from "next";
import Link from "next/link";
import { AnimateIn } from "@/components/AnimateIn";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "HeelFace Case Study — Clive Moyo",
  description:
    "A wrestler-first tracking concept exploring how fans could discover and follow wrestlers across multiple promotions. Self-directed UX case study.",
};

const projectMeta = [
  {
    label: "My role",
    value:
      "End-to-end UX/UI — framing, strategy, IA, prototyping, test design, running the sessions, synthesis, and iteration.",
  },
  {
    label: "Project type",
    value:
      "Self-directed concept. No shipped product; mock data; five usability participants across two rounds.",
  },
  {
    label: "Tools",
    value:
      "Research & strategy, Mermaid (diagrams), React (interactive prototype), moderated usability testing.",
  },
  {
    label: "Scope",
    value:
      "Multi-stage: reframe → strategy → IA → prototype → two test rounds → handoff.",
  },
];

const hypotheses = [
  {
    hypothesis: "Users go to \"My Wrestlers\" for personal updates",
    result: "refuted",
    detail: "they went to Home",
  },
  {
    hypothesis: "\"My Wrestlers\" reads as the hero",
    result: "refuted",
    detail: "read as settings",
  },
  {
    hypothesis: "Event card reads as full card, not filtered",
    result: "failed",
    detail: "for a participant",
  },
  {
    hypothesis: "Seen state reads as recall, not clutter",
    result: "failed",
    detail: "expected it cleared",
  },
  {
    hypothesis: "Provenance (confirmed/rumoured + sources) is understood",
    result: "supported",
    detail: "",
  },
  {
    hypothesis: "Pull-not-push model is understood",
    result: "partial",
    detail: "understood, but alerts still expected",
  },
];

const revalidation = [
  {
    issue: "Where personal updates live",
    round1: "Expected Home, found nothing there",
    round2: "Home is the update destination",
  },
  {
    issue: "Event card (lens vs filter)",
    round1: "Read as filtered",
    round2: "Read as the full card",
  },
  {
    issue: "Seen / recall",
    round1: "Seen items caused confusion",
    round2: "Cleared, and recoverable",
  },
];

function ResultBadge({ result }: { result: string }) {
  const map: Record<string, { bg: string; text: string; label: string }> = {
    refuted: { bg: "#FDEBEC", text: "#9F2F2D", label: "Refuted" },
    failed: { bg: "#FBF3DB", text: "#956400", label: "Failed" },
    supported: { bg: "#EDF3EC", text: "#346538", label: "Supported" },
    partial: { bg: "#E1F3FE", text: "#1F6C9F", label: "Partial" },
  };
  const s = map[result] ?? map.partial;
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full"
      style={{ backgroundColor: s.bg, color: s.text }}
    >
      {s.label}
    </span>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="font-editorial text-3xl sm:text-4xl mb-6"
      style={{ color: "var(--color-ink)" }}
    >
      {children}
    </h2>
  );
}

function ChapterLabel({ label }: { label: string }) {
  return (
    <p
      className="text-xs font-mono uppercase tracking-widest mb-4"
      style={{ color: "var(--color-ink-tertiary)" }}
    >
      {label}
    </p>
  );
}

function Divider() {
  return (
    <div
      className="mb-16"
      style={{ borderTop: "1px solid var(--color-border)" }}
    />
  );
}

function Body({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`text-base leading-loose ${className}`}
      style={{ color: "var(--color-ink-secondary)", maxWidth: "65ch" }}
    >
      {children}
    </p>
  );
}

export default function HeelFacePage() {
  return (
    <div className="px-6 pt-28 pb-24">
      <div className="max-w-5xl mx-auto">

        {/* Back */}
        <AnimateIn>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm mb-14 transition-colors duration-150 cursor-pointer"
            style={{ color: "var(--color-ink-secondary)" }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All work
          </Link>
        </AnimateIn>

        {/* ── HERO ── */}
        <AnimateIn delay={0.05}>
          <p
            className="text-xs font-mono uppercase tracking-widest mb-5"
            style={{ color: "var(--color-ink-secondary)" }}
          >
            Self-directed concept · UX / UI Case Study · 2025
          </p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h1
            className="font-editorial text-4xl sm:text-5xl md:text-6xl mb-10"
            style={{ color: "var(--color-ink)", maxWidth: "22ch" }}
          >
            Designing for the fan who follows wrestlers, not promotions
          </h1>
        </AnimateIn>

        {/* Three-column problem summary */}
        <AnimateIn delay={0.15}>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-px mb-12"
            style={{ backgroundColor: "var(--color-border)" }}
          >
            {[
              {
                label: "The problem",
                text: "Dedicated wrestling fans follow wrestlers across promotions — but every product organises information by promotion and event.",
              },
              {
                label: "The insight",
                text: "The data is on the wrong axis — by promotion, when fans think by wrestler — and changes to it aren't trusted.",
              },
              {
                label: "The turn",
                text: "Usability testing refuted my core navigation hypothesis — and I caught it before committing to high-fidelity design.",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-7"
                style={{ backgroundColor: "var(--color-canvas)" }}
              >
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-3"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  {item.label}
                </p>
                <p
                  className="text-sm leading-loose"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </AnimateIn>

        {/* Meta grid */}
        <AnimateIn delay={0.2}>
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-16 pb-16"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            {projectMeta.map((item) => (
              <div key={item.label}>
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-2.5"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  {item.label}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </AnimateIn>

        {/* ── AT A GLANCE ── */}
        <AnimateIn>
          <section className="mb-16" aria-labelledby="glance">
            <ChapterLabel label="At a glance" />
            <SectionHeading>The short version</SectionHeading>
            <Body className="mb-8">
              A wrestler-first concept for tracking pro wrestlers across
              promotions — and, more than that, a case study in making design
              decisions under evidence.
            </Body>
            <div
              className="p-7 rounded-xl"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
              }}
            >
              <ul className="flex flex-col gap-4">
                {[
                  {
                    bold: "The core move:",
                    text: "reframing the brief from \"information is scattered\" to \"the data is organised on the wrong axis, and its changes aren't trusted.\"",
                  },
                  {
                    bold: "The spine of the work:",
                    text: "design decisions held as testable hypotheses, not assertions.",
                  },
                  {
                    bold: "The headline result:",
                    text: "testing refuted my central navigation hypothesis; I restructured and re-tested before high-fidelity.",
                  },
                  {
                    bold: "What it shows:",
                    text: "judgment under evidence — including being wrong, noticing, and correcting course.",
                  },
                ].map((item) => (
                  <li
                    key={item.bold}
                    className="text-sm leading-loose"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    <span
                      className="font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {item.bold}
                    </span>{" "}
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── THE REFRAME ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="1 · The reframe" />
            <SectionHeading>Finding the real problem</SectionHeading>
            <div className="flex flex-col gap-5 mb-8">
              <Body>
                The brief asked for an aggregator. I pushed on that, because
                aggregation didn&apos;t survive contact with reality. Sites like
                Cagematch already aggregate cards, results and ratings for almost
                every promotion. If &ldquo;scattered information&rdquo; were the
                whole problem, it would already be solved.
              </Body>
              <Body>
                So I reframed it. What those tools share is that they&apos;re all
                organised{" "}
                <strong style={{ color: "var(--color-ink)" }}>
                  by promotion and by event
                </strong>
                . But a dedicated fan&apos;s interest is organised{" "}
                <strong style={{ color: "var(--color-ink)" }}>by wrestler</strong>{" "}
                — they follow specific people across whatever shows those people
                turn up on. The information isn&apos;t missing; it&apos;s filed on
                the wrong axis. And cards change constantly, and fans get burned
                when they can&apos;t tell what changed or whether to believe it.
              </Body>
            </div>
            <div
              className="my-8 p-7 border-l-4"
              style={{
                borderColor: "var(--color-ink)",
                backgroundColor: "var(--color-surface)",
              }}
            >
              <p
                className="text-base leading-loose"
                style={{ color: "var(--color-ink-secondary)" }}
              >
                Wrestling information is organised by promotion and event, but
                fans organise their interest by wrestler — so following the people
                they care about means stitching together scattered, siloed sources
                whose changes they can&apos;t easily trust. HeelFace inverts the
                axis: wrestler-first, and makes changes trustworthy enough that a
                fan would rather check here first.
              </p>
            </div>
            <Body>
              This reframe became the spine of every decision that followed.
              The work isn&apos;t &ldquo;I designed a wrestling app.&rdquo; It&apos;s
              &ldquo;I questioned the obvious framing and found the one that was
              actually defensible.&rdquo;
            </Body>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── WHO IT'S FOR ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="2 · Who it&apos;s for" />
            <SectionHeading>The hardest user on purpose</SectionHeading>
            <div className="flex flex-col gap-5">
              <Body>
                <strong style={{ color: "var(--color-ink)" }}>
                  Dan, 27 — &ldquo;the multi-promotion follower.&rdquo;
                </strong>{" "}
                Watches WWE and AEW weekly, follows NJPW and a couple of UK
                indies, and keeps a mental list of around fifteen wrestlers across
                all of them. He juggles a stats site, a subreddit, and a handful
                of social accounts, and second-screens his phone during live shows.
              </Body>
              <Body>
                His pain isn&apos;t <em>finding</em> information — it&apos;s that
                the information is fragmented by promotion while his interest is
                organised by wrestler, and that he gets burned when an announced
                match changes or when he&apos;s spoiled on a taped show.
                He&apos;d abandon a new product instantly if its coverage had gaps,
                because incompleteness destroys the one thing he needs: trust.
              </Body>
              <Body>
                I deliberately did not design for the casual viewer. Casual and
                hardcore fans want opposite things, and serving both tends to
                produce something too shallow to retain the people who&apos;d
                actually use it. Choosing the harder, narrower user was itself a
                strategic decision.
              </Body>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── STRATEGY ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="3 · The wrestler-first strategy" />
            <SectionHeading>Every screen defined by the spine</SectionHeading>
            <Body className="mb-6">
              If the unit of the product is the wrestler, every screen needs a
              defined relationship to that spine. I resolved the structure into
              four roles:
            </Body>
            <ul className="flex flex-col gap-3 mb-8 text-sm leading-loose" style={{ maxWidth: "60ch" }}>
              {[
                {
                  strong: "My Wrestlers",
                  text: "— embodies the spine (data re-organised wrestler-first).",
                },
                {
                  strong: "Events",
                  text: "— the authoritative source of truth; personalisation is a lens on top, never a replacement.",
                },
                {
                  strong: "Wrestlers (catalogue)",
                  text: "— a discovery utility that feeds the spine; not a destination.",
                },
                { strong: "Home", text: "— a blend of the above." },
              ].map((item) => (
                <li
                  key={item.strong}
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  <strong style={{ color: "var(--color-ink)" }}>
                    {item.strong}
                  </strong>{" "}
                  {item.text}
                </li>
              ))}
            </ul>
            <Body>
              One principle I held throughout:{" "}
              <strong style={{ color: "var(--color-ink)" }}>
                product honesty
              </strong>
              . With no backend, the prototype could not send real-time alerts
              — so it must never imply that it does. A permanent line on the
              feed reads: &ldquo;HeelFace checks for changes when you open it
              — you won&apos;t be pinged the moment they happen.&rdquo;
              Designing the honest limitation in mattered more than a slicker demo.
            </Body>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── IA ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="4 · Information architecture" />
            <SectionHeading>A decision, not a default</SectionHeading>
            <div className="flex flex-col gap-5 mb-10">
              <Body>
                I designed a{" "}
                <strong style={{ color: "var(--color-ink)" }}>task-based</strong>{" "}
                IA (organised around what Dan is trying to do) and a{" "}
                <strong style={{ color: "var(--color-ink)" }}>data-type</strong>{" "}
                IA (organised by Wrestlers / Events / Changes / Saved), then
                argued them against each other rather than defaulting to one.
              </Body>
              <Body>
                The data-type version is cleaner and scales more easily — but
                it organises navigation by exactly the axis the product exists to
                escape. The task-based IA matches the user&apos;s mental model
                and makes the wrestler-first thesis structural rather than
                cosmetic.
              </Body>
              <Body>
                The more useful move was to refuse the either/or: I kept the{" "}
                <strong style={{ color: "var(--color-ink)" }}>
                  data-type structure as the underlying content model
                </strong>{" "}
                and the{" "}
                <strong style={{ color: "var(--color-ink)" }}>
                  task-based structure as the navigation
                </strong>{" "}
                — they operate at different layers and aren&apos;t in competition.
              </Body>
            </div>

            {/* Evolution tracker */}
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-px mb-10"
              style={{ backgroundColor: "var(--color-border)" }}
            >
              {[
                {
                  label: "Initial assumption",
                  text: "\"My Wrestlers should be the primary personalised destination.\"",
                },
                {
                  label: "Testing insight",
                  text: "Users needed a broader catch-up surface before entering a deeper tracking workspace.",
                },
                {
                  label: "Final direction",
                  text: "Home became the personalised overview, while My Wrestlers became the dedicated monitoring space.",
                },
              ].map((step) => (
                <div
                  key={step.label}
                  className="p-6"
                  style={{ backgroundColor: "var(--color-canvas)" }}
                >
                  <p
                    className="text-xs font-mono uppercase tracking-widest mb-3"
                    style={{ color: "var(--color-ink-tertiary)" }}
                  >
                    {step.label}
                  </p>
                  <p
                    className="text-sm leading-loose"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            {/* IA diagrams */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <figure>
                <div
                  className="overflow-hidden rounded-lg mb-3"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <img
                    src="/case-studies/heelface/images/heelface_ia_task_based.png"
                    alt="Task-based IA for HeelFace: top-level navigation splits into Home, My Wrestlers, Events, and Wrestlers catalogue. Colour encodes authority."
                    className="w-full block"
                  />
                </div>
                <figcaption
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  <strong style={{ color: "var(--color-ink-secondary)" }}>
                    Initial IA — the hypothesis.
                  </strong>{" "}
                  Shown as first designed — testing suggested relocating the
                  personalised hero to Home.
                </figcaption>
              </figure>
              <figure>
                <div
                  className="overflow-hidden rounded-lg mb-3"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <img
                    src="/case-studies/heelface/images/heelface_ia_post_test.png"
                    alt="Revised IA after testing: Home is now the personalised catch-up hero, My Wrestlers becomes the dedicated monitoring workspace."
                    className="w-full block"
                  />
                </div>
                <figcaption
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  <strong style={{ color: "var(--color-ink-secondary)" }}>
                    Revised IA — after testing.
                  </strong>{" "}
                  Home carries the personalised catch-up; My Wrestlers becomes
                  the management and monitoring space.
                </figcaption>
              </figure>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── DYNAMIC BEHAVIOUR ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="5 · Dynamic behaviour" />
            <SectionHeading>Ranked by user value, not by cleverness</SectionHeading>
            <Body className="mb-6">
              I catalogued every moment where the interface should adapt to state
              — then cut what didn&apos;t earn its place. (A &ldquo;Heel/Face&rdquo;
              alignment filter: alignment is kayfabe, flips mid-storyline, and
              isn&apos;t how anyone searches. Cut.)
            </Body>
            <p
              className="text-sm font-medium mb-4"
              style={{ color: "var(--color-ink)" }}
            >
              The moments that stayed all served the two real jobs:
            </p>
            <ul
              className="flex flex-col gap-3 text-sm leading-loose"
              style={{ maxWidth: "60ch" }}
            >
              {[
                {
                  strong: "Change detection",
                  text: "a 'since your last visit' digest, scoped to the wrestlers you follow.",
                },
                {
                  strong: "Provenance",
                  text: "every change shows whether it's confirmed or rumoured, and how many sources back it.",
                },
                {
                  strong: "Lens, not filter",
                  text: "on an event card, your wrestlers are pinned and highlighted, but the full card stays visible.",
                },
                {
                  strong: "Spoiler control",
                  text: "for taped shows, results stay hidden behind a deliberate reveal.",
                },
                {
                  strong: "Optimistic follow",
                  text: "instant state change, with a real rollback path when a save fails.",
                },
              ].map((item) => (
                <li
                  key={item.strong}
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  <strong style={{ color: "var(--color-ink)" }}>
                    {item.strong}
                  </strong>{" "}
                  — {item.text}
                </li>
              ))}
            </ul>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── PROTOTYPE ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="6 · The prototype" />
            <SectionHeading>Every decision made clickable</SectionHeading>
            <Body className="mb-8">
              A working React prototype became the project&apos;s source of truth
              — rather than describing the design in Figma and leaving behaviour
              to imagination.
            </Body>
            <div
              className="overflow-hidden rounded-xl mb-4"
              style={{
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-surface)",
              }}
            >
              <iframe
                src="/case-studies/heelface/prototype/HeelFace_standalone.html"
                title="HeelFace interactive prototype"
                className="w-full"
                style={{ height: "600px", border: "none" }}
                loading="lazy"
              />
            </div>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--color-ink-tertiary)", maxWidth: "65ch" }}
            >
              The HeelFace prototype, running live. Follow a couple of wrestlers,
              then use the &ldquo;Backstage&rdquo; panel to simulate a card change
              and watch the feed update.{" "}
              <em>Backstage is test scaffolding, not product UI.</em>
            </p>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── TESTING ── */}
        <AnimateIn>
          <section className="mb-16">
            <div className="mb-5">
              <span
                className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{ backgroundColor: "#FDEBEC", color: "#9F2F2D" }}
              >
                The turning point
              </span>
            </div>
            <ChapterLabel label="7 · Testing" />
            <SectionHeading>Where I was proven wrong</SectionHeading>
            <div className="flex flex-col gap-5 mb-10">
              <Body>
                Rather than test generic &ldquo;can you find X&rdquo; tasks, I
                framed each contested decision as a{" "}
                <strong style={{ color: "var(--color-ink)" }}>hypothesis</strong>{" "}
                and ran moderated, think-aloud sessions against it — three
                participants in the first round. The point wasn&apos;t to confirm
                the design; it was to find where it broke.
              </Body>
              <Body>
                With three non-fan participants, I treated this as
                friction-finding — evidence about <em>usability</em>, not proof
                about wrestling-domain preferences. Even so, two of my hypotheses
                were refuted.
              </Body>
            </div>

            {/* Key finding box */}
            <div
              className="mb-10 p-7 rounded-xl"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                className="text-sm font-medium mb-4"
                style={{ color: "var(--color-ink)" }}
              >
                My central navigation bet was wrong
              </p>
              <p
                className="text-sm leading-loose mb-6"
                style={{ color: "var(--color-ink-secondary)", maxWidth: "60ch" }}
              >
                I had made &ldquo;My Wrestlers&rdquo; the hero — the place
                personalised updates lived. Every participant expected that content
                on{" "}
                <strong style={{ color: "var(--color-ink)" }}>Home</strong>, and
                read &ldquo;My Wrestlers&rdquo; as a settings or management area.
                This was the most valuable thing the test produced.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "I assume Home is where my updates would be.",
                  "That sounds like where I manage favourites.",
                ].map((q, i) => (
                  <blockquote
                    key={i}
                    className="text-sm leading-loose italic p-4 rounded-lg"
                    style={{
                      backgroundColor: "var(--color-canvas)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-ink-secondary)",
                    }}
                  >
                    &ldquo;{q}&rdquo;
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Hypotheses table */}
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <caption
                  className="text-xs font-mono uppercase tracking-widest text-left pb-4"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  Round 1 — hypotheses vs. evidence (3 participants)
                </caption>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <th
                      className="text-left py-3 pr-6 font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Hypothesis
                    </th>
                    <th
                      className="text-left py-3 font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Result
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {hypotheses.map((h, i) => (
                    <tr
                      key={i}
                      style={{ borderBottom: "1px solid var(--color-border)" }}
                    >
                      <td
                        className="py-3 pr-6"
                        style={{ color: "var(--color-ink-secondary)" }}
                      >
                        {h.hypothesis}
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <ResultBadge result={h.result} />
                          {h.detail && (
                            <span style={{ color: "var(--color-ink-tertiary)" }}>
                              {h.detail}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p
              className="text-xs italic"
              style={{ color: "var(--color-ink-tertiary)", maxWidth: "65ch" }}
            >
              Held honestly: three participants surface major friction, not
              statistical behaviour — so I report these as &ldquo;observed with
              three participants,&rdquo; not as proof about all users.
            </p>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── ITERATION ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="8 · Iteration" />
            <SectionHeading>Fixing what the evidence exposed</SectionHeading>
            <Body className="mb-10">
              The evidence pointed deeper than a rename. I restructured to match
              the mental model the test revealed.
            </Body>

            {/* Fix 1 */}
            <div className="mb-10">
              <p
                className="text-sm font-medium mb-3"
                style={{ color: "var(--color-ink)" }}
              >
                Restructure: Home becomes the feed
              </p>
              <Body>
                People wanted Home to do the job &ldquo;My Wrestlers&rdquo; was
                built for — so I moved the personalised change digest to{" "}
                <strong style={{ color: "var(--color-ink)" }}>Home</strong>,
                where people already looked, and recast{" "}
                <strong style={{ color: "var(--color-ink)" }}>
                  My Wrestlers
                </strong>{" "}
                as the &ldquo;manage who you follow&rdquo; list, which is what
                participants had assumed it was. The design stopped fighting the
                mental model and started matching it.
              </Body>
            </div>

            {/* Fix 2 */}
            <div className="mb-10">
              <p
                className="text-sm font-medium mb-3"
                style={{ color: "var(--color-ink)" }}
              >
                Micro-fix: lens, not filter
              </p>
              <Body className="mb-6">
                The misread happened because the highlighted match floated to
                the top — which pattern-matches to &ldquo;filtered result&rdquo;
                — while the reassurance sat at the bottom where the misreader
                never reached. The fix front-loads proof: an explicit match count
                (&ldquo;Full card · 3 matches&rdquo;) and a &ldquo;Rest of the
                card&rdquo; divider that reframes the reorder as structure rather
                than exclusion. No new colour, no toggle.
              </Body>
              <figure>
                <div
                  className="overflow-hidden rounded-lg mb-3 flex items-center justify-center p-6"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <img
                    src="/case-studies/heelface/images/events_card_lens_fix_after.png"
                    alt="Event card showing 'Full card, 2 matches', the user's wrestler pinned at the top, and a 'Rest of the card, in card order' divider below."
                    style={{ maxWidth: "480px", width: "100%" }}
                    className="block"
                  />
                </div>
                <figcaption
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  After the fix: the count and divider make it unmistakable
                  that the full card is present and the user&apos;s wrestler is
                  pinned, not isolated.
                </figcaption>
              </figure>
            </div>

            {/* Fix 3 */}
            <div>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: "var(--color-ink)" }}
              >
                Redesign: seen, with recall
              </p>
              <Body className="mb-6">
                &ldquo;Seen&rdquo; was a genuine conflict between two needs —
                &ldquo;seen = cleared&rdquo; and &ldquo;let me look that up
                again.&rdquo; The fix separates them: marking a change seen clears
                it from the active digest, and seen items collect in a collapsed
                &ldquo;Seen earlier&rdquo; group with undo. It&apos;s the
                email-archive pattern, so users arrive already knowing how it works.
              </Body>
              <figure>
                <div
                  className="overflow-hidden rounded-lg mb-3 flex items-center justify-center p-6"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <img
                    src="/case-studies/heelface/images/seen_earlier_recall_after.png"
                    alt="Home feed with an empty active digest reading 'Nothing new', and a separate expanded 'Seen earlier' group containing a previously seen change with an undo control."
                    style={{ maxWidth: "480px", width: "100%" }}
                    className="block"
                  />
                </div>
                <figcaption
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  After the fix: the active list clears when a change is seen,
                  but the change stays recoverable from a separate, collapsed
                  group.
                </figcaption>
              </figure>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── RE-VALIDATION ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="9 · Re-validation" />
            <SectionHeading>Closing the loop</SectionHeading>
            <Body className="mb-6">
              A fix isn&apos;t validated until it&apos;s re-tested. I ran a
              second round with two fresh participants and pre-written pass/fail
              criteria — so I was measuring first-run clarity, not what earlier
              participants had learned. The specific failures no longer appeared.
            </Body>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                "This is exactly where I expected changes.",
                "Full card tells me everything is here.",
              ].map((q, i) => (
                <blockquote
                  key={i}
                  className="text-sm leading-loose italic p-4 rounded-lg"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-ink-secondary)",
                  }}
                >
                  &ldquo;{q}&rdquo;
                </blockquote>
              ))}
            </div>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <caption
                  className="text-xs font-mono uppercase tracking-widest text-left pb-4"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  Before / after the iteration
                </caption>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <th
                      className="text-left py-3 pr-6 font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Issue
                    </th>
                    <th
                      className="text-left py-3 pr-6 font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Round 1
                    </th>
                    <th
                      className="text-left py-3 font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Round 2 (2 participants)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {revalidation.map((row, i) => (
                    <tr
                      key={i}
                      style={{ borderBottom: "1px solid var(--color-border)" }}
                    >
                      <td
                        className="py-3 pr-6"
                        style={{ color: "var(--color-ink-secondary)" }}
                      >
                        {row.issue}
                      </td>
                      <td
                        className="py-3 pr-6"
                        style={{ color: "var(--color-ink-secondary)" }}
                      >
                        {row.round1}
                      </td>
                      <td
                        className="py-3"
                        style={{ color: "var(--color-ink-secondary)" }}
                      >
                        {row.round2}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p
              className="text-xs italic"
              style={{ color: "var(--color-ink-tertiary)", maxWidth: "65ch" }}
            >
              Held honestly: a clean second round with two non-fans, in a
              confirmation-framed test, is directional — not proof the design
              works for everyone. The accurate claim is that the Round 1 failures
              were{" "}
              <strong style={{ color: "var(--color-ink-tertiary)" }}>
                no longer observed
              </strong>
              , not that the design is &ldquo;validated.&rdquo;
            </p>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── HI-FI ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="10 · High fidelity & handoff" />
            <SectionHeading>Taking it toward production</SectionHeading>
            <Body className="mb-6">
              With the structure holding up across both rounds, I took the
              prototype toward production rather than re-describing it in a new
              tool.
            </Body>
            <ul
              className="flex flex-col gap-3 mb-10 text-sm leading-loose"
              style={{ maxWidth: "60ch" }}
            >
              {[
                {
                  strong: "Design system:",
                  text: "a dark broadcast aesthetic — condensed display type, a 'title-belt gold' accent reserved for your wrestlers, red for changes and alerts, colour never the sole signal.",
                },
                {
                  strong: "States:",
                  text: "loading skeletons and a load-error / retry state, alongside the empty and edge states.",
                },
                {
                  strong: "Responsive:",
                  text: "a bottom tab bar and 44px touch targets on mobile — the real usage context, since fans second-screen on a phone.",
                },
                {
                  strong: "Accessibility:",
                  text: "all text/UI contrast checked to WCAG AA; semantic headings; focus moved to screen on navigation; reduced-motion honoured.",
                },
              ].map((item) => (
                <li
                  key={item.strong}
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  <strong style={{ color: "var(--color-ink)" }}>
                    {item.strong}
                  </strong>{" "}
                  {item.text}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {[
                {
                  src: "/case-studies/heelface/images/routeB_mobile_bottomnav.png",
                  alt: "HeelFace on a narrow mobile viewport with a fixed bottom tab bar and single-column content.",
                },
                {
                  src: "/case-studies/heelface/images/routeB_loading_state.png",
                  alt: "HeelFace loading state showing shimmer skeleton placeholders.",
                },
                {
                  src: "/case-studies/heelface/images/routeB_error_state.png",
                  alt: "HeelFace load-error state: a bordered alert reading 'Couldn't load the latest' with a Retry button.",
                },
              ].map((img, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-lg"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full block"
                  />
                </div>
              ))}
            </div>
            <p
              className="text-xs"
              style={{ color: "var(--color-ink-tertiary)" }}
            >
              Production-leaning states: mobile bottom-nav, loading skeletons,
              and a load-error with retry.
            </p>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── LIMITATIONS ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="11 · What I didn't prove" />
            <SectionHeading>Naming the edges of the evidence</SectionHeading>
            <Body className="mb-6">
              Naming the edges of the evidence is part of the work, not an
              apology for it.
            </Body>
            <ul
              className="flex flex-col gap-4 text-sm leading-loose"
              style={{ maxWidth: "60ch" }}
            >
              {[
                {
                  strong: "Fan-domain questions are unproven.",
                  text: "Spoiler-culture fit, how fans weigh 'rumoured vs confirmed', and full-card vs wrestler-only preference were tested only with non-fans. These need recruited wrestling fans.",
                },
                {
                  strong: "The notification expectation is unresolved.",
                  text: "Users understood the pull model but still expected alerts. The honest caption mitigates it; only a real backend resolves it.",
                },
                {
                  strong: "Sample size is small.",
                  text: "Five participants across two rounds surface major friction, not statistical behaviour — and I've framed every finding accordingly.",
                },
                {
                  strong: "It's a concept.",
                  text: "No shipped product, no real data, no live users. The work is the thinking and the evidence, not a launch.",
                },
              ].map((item) => (
                <li
                  key={item.strong}
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  <strong style={{ color: "var(--color-ink)" }}>
                    {item.strong}
                  </strong>{" "}
                  {item.text}
                </li>
              ))}
            </ul>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── REFLECTION ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="12 · Reflection" />
            <SectionHeading>Decision → hypothesis → test → evidence → iteration</SectionHeading>
            <Body className="mb-6">
              The most useful moment in the whole project was a refuted
              hypothesis, because catching it in a lo-fi prototype cost a
              restructure — catching it after high-fidelity would have cost far
              more.
            </Body>
            <div
              className="p-7 rounded-xl"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                className="text-xs font-mono uppercase tracking-widest mb-4"
                style={{ color: "var(--color-ink-tertiary)" }}
              >
                How this was made
              </p>
              <p
                className="text-sm leading-loose"
                style={{ color: "var(--color-ink-secondary)", maxWidth: "60ch" }}
              >
                This is a self-directed concept project, and I want to be
                transparent about how it was made. I worked with AI tooling
                throughout the process — to pressure-test my framing, generate
                the diagrams and prototype code, draft the test plans, and render
                screens. The problem definition, the strategic and IA decisions,
                the choice of what to test, the running of the usability sessions,
                and the interpretation of what the findings meant were mine. In
                short: the production was AI-assisted; the design judgment and the
                decisions are what I&apos;m presenting here.
              </p>
            </div>
          </section>
        </AnimateIn>

        {/* Footer nav */}
        <AnimateIn>
          <div
            className="flex items-center justify-between pt-12"
            style={{ borderTop: "1px solid var(--color-border)" }}
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer"
              style={{ color: "var(--color-ink-secondary)" }}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to all work
            </Link>
            <Link
              href="/work/case-studies/nhs-referral"
              className="text-sm font-medium transition-colors duration-150 cursor-pointer"
              style={{ color: "var(--color-ink-secondary)" }}
            >
              Next: NHS Referral Waiting &rarr;
            </Link>
          </div>
        </AnimateIn>

      </div>
    </div>
  );
}
