import type { Metadata } from "next";
import Link from "next/link";
import { AnimateIn } from "@/components/AnimateIn";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "NHS Referral Waiting Case Study — Clive Moyo",
  description:
    "A healthcare concept exploring how patients could better understand and navigate NHS referral waiting journeys. Informed by experience coordinating NHS outpatient referrals.",
};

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

function Body({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-base leading-loose ${className}`}
      style={{ color: "var(--color-ink-secondary)", maxWidth: "65ch" }}
    >
      {children}
    </p>
  );
}

function EvidenceTag({
  type,
}: {
  type: "observed" | "inferred" | "assumed" | "untested";
}) {
  const map = {
    observed: { bg: "#EDF3EC", text: "#346538", label: "observed" },
    inferred: { bg: "#E1F3FE", text: "#1F6C9F", label: "inferred" },
    assumed: { bg: "#FBF3DB", text: "#956400", label: "assumed" },
    untested: { bg: "#FDEBEC", text: "#9F2F2D", label: "untested" },
  };
  const s = map[type];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full mx-1"
      style={{ backgroundColor: s.bg, color: s.text }}
    >
      {s.label}
    </span>
  );
}

export default function NHSReferralPage() {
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
            Concept · UX Case Study · 2025
          </p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h1
            className="font-editorial text-4xl sm:text-5xl md:text-6xl mb-6"
            style={{ color: "var(--color-ink)", maxWidth: "20ch" }}
          >
            Making the wait legible, not longer
          </h1>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <p
            className="text-lg leading-loose mb-8"
            style={{ color: "var(--color-ink-secondary)", maxWidth: "52ch" }}
          >
            A way to follow an NHS referral — built for the patient who reads
            silence as a threat.
          </p>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <div
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg mb-14"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
            }}
          >
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--color-ink-secondary)" }}
            >
              Informed by my work coordinating NHS outpatient referrals.
              A concept, not a live system. No real patient data, no
              Trust-identifiable material.
            </p>
          </div>
        </AnimateIn>

        {/* ── EVIDENCE KEY ── */}
        <AnimateIn delay={0.22}>
          <div
            className="mb-16 p-7 rounded-xl"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
            }}
          >
            <p
              className="text-xs font-mono uppercase tracking-widest mb-5"
              style={{ color: "var(--color-ink-tertiary)" }}
            >
              How to read the evidence in this piece
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {[
                {
                  type: "observed" as const,
                  desc: "Documented, or close to a person's own words.",
                },
                {
                  type: "inferred" as const,
                  desc: "My interpretation of what the evidence means.",
                },
                {
                  type: "assumed" as const,
                  desc: "A reasoned belief I haven't validated.",
                },
                {
                  type: "untested" as const,
                  desc: "A hypothesis I held and could not confirm.",
                },
              ].map((item) => (
                <div key={item.type}>
                  <div className="mb-2">
                    <EvidenceTag type={item.type} />
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>

        {/* ── SHORT VERSION ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="The short version — about 90 seconds" />
            <SectionHeading>At a glance</SectionHeading>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
              style={{ backgroundColor: "var(--color-border)" }}
            >
              {[
                {
                  label: "The problem",
                  text: "After a GP referral, a patient can see that they're waiting but not where they are in it. The system shows a coarse, undated status against a 14-day expectation it can't meet — so silence fills with the worst explanation.",
                },
                {
                  label: "The insight",
                  text: "The patient who rings on day 15 isn't over-anxious. They're following an instruction — \"ring if you've heard nothing in two weeks\" — the system can't honour for a routine referral. The chase call is rational compliance with a broken promise.",
                },
                {
                  label: "What research changed",
                  text: "My model didn't survive intact — it got located. Waiting isn't one experience; it's at least three styles. The sharpest finding cut against my own design: the same honest information that helps an anxious patient could manufacture anxiety in one who was coping by not looking.",
                },
                {
                  label: "The design",
                  text: "One orientation view that answers: where am I, is this normal, what's next, do I need to act — offered when the patient seeks it, never pushed. Position is shown as stage, not time, so the wait never becomes a countdown.",
                },
                {
                  label: "Where it ends",
                  text: "Not 'this solved the problem.' I haven't claimed the design works. I built it to be tested, and stated exactly which results would tell me I was wrong.",
                },
              ].map((beat) => (
                <div
                  key={beat.label}
                  className="p-7"
                  style={{ backgroundColor: "var(--color-canvas)" }}
                >
                  <p
                    className="text-xs font-mono uppercase tracking-widest mb-3"
                    style={{ color: "var(--color-ink-tertiary)" }}
                  >
                    {beat.label}
                  </p>
                  <p
                    className="text-sm leading-loose"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {beat.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── 01 THE OBSERVATION ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="01 — the observation" />
            <SectionHeading>
              A patient can do everything right and still be lost
            </SectionHeading>
            <div className="flex flex-col gap-5">
              <Body>
                Coordinating outpatient referrals, I fielded the same call again
                and again:{" "}
                <em>
                  &ldquo;I&apos;m just chasing up my referral — I was told to
                  ring if I hadn&apos;t heard in two weeks.&rdquo;
                </em>{" "}
                The patient had done nothing wrong. A letter or their GP set a
                14-day expectation; the system, for a routine haematology
                referral, can&apos;t meet it.
              </Body>
              <Body>
                At day 15, silence didn&apos;t read as &ldquo;still in the
                queue.&rdquo; It read as{" "}
                <em>
                  &ldquo;the thing I was promised didn&apos;t happen, so
                  something is wrong.&rdquo;
                </em>{" "}
                That reframed the problem. The chase call isn&apos;t a difficult
                patient — it&apos;s a rational response to a broken expectation.{" "}
                <EvidenceTag type="observed" />
              </Body>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── 02 THE PROBLEM ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="02 — the problem, precisely" />
            <SectionHeading>Status without orientation</SectionHeading>
            <div className="flex flex-col gap-5">
              <Body>
                The obvious objection is that the NHS App already shows status.
                It does — and that&apos;s the problem, more than its absence
                would be. For a triage-based referral it shows a coarse, undated
                label like &ldquo;waiting to be booked.&rdquo; At week six, with
                no date and no interpretation, the patient can&apos;t tell{" "}
                <em>normal</em> from <em>stuck</em>.
              </Body>
              <Body>
                The genuine gaps are two:{" "}
                <strong style={{ color: "var(--color-ink)" }}>
                  no realistic horizon
                </strong>
                , and{" "}
                <strong style={{ color: "var(--color-ink)" }}>
                  no interpretation of what the status means
                </strong>
                . <EvidenceTag type="observed" /> The problem isn&apos;t a black
                box — it&apos;s information that looks like an answer but
                doesn&apos;t function as one.
              </Body>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── 03 THE ANALYSIS ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="03 — the analysis" />
            <SectionHeading>
              Where the referral and the patient part ways
            </SectionHeading>
            <Body className="mb-8">
              I mapped the true system state against the patient&apos;s perception
              across the referral&apos;s stages. They diverge at three moments —
              and at one, they point in opposite directions.
            </Body>

            {/* Gap map */}
            <figure className="mb-10">
              <div
                className="overflow-hidden rounded-lg mb-4 p-6 flex items-center justify-center"
                style={{
                  backgroundColor: "#F7F9F8",
                  border: "1px solid var(--color-border)",
                }}
              >
                <img
                  src="/case-studies/nhs-referral/images/nhs_gap_map.svg"
                  alt="Gap map: two vertical rails over time. The left rail is the true system state; the right is the uncertainty-amplifier's perception. Three gap-moments are marked; G3, the silent return-to-GP handoff, is the widest and shown in red."
                  style={{ maxWidth: "600px", width: "100%" }}
                  className="block"
                />
              </div>
              <figcaption
                className="text-xs leading-relaxed"
                style={{ color: "var(--color-ink-tertiary)" }}
              >
                Gap map — system reality <EvidenceTag type="observed" /> against
                the amplifier&apos;s perception <EvidenceTag type="inferred" />.
                The gap is widest at G3: when triage returns a referral to the GP,
                it can sit unowned between primary and secondary care — while the
                patient sees nothing change.
              </figcaption>
            </figure>

            <Body className="mb-8">
              The red moment, <strong style={{ color: "var(--color-ink)" }}>G3</strong>,
              is the one I could only know from inside the queue: when triage
              returns a referral to the GP, it can sit unowned between primary and
              secondary care. The system has sent it <em>backward</em> — while the
              patient, seeing nothing change, is the most confident they&apos;ve
              ever been that it&apos;s progressing.{" "}
              <EvidenceTag type="observed" /> That invisible stall becomes a design
              problem later.
            </Body>

            {/* Anxiety sawtooth */}
            <figure>
              <div
                className="overflow-hidden rounded-lg mb-4 p-6 flex items-center justify-center"
                style={{
                  backgroundColor: "#F7F9F8",
                  border: "1px solid var(--color-border)",
                }}
              >
                <img
                  src="/case-studies/nhs-referral/images/nhs_anxiety_sawtooth.svg"
                  alt="A hypothesised anxiety curve over the wait, drawn as a dashed line because it is a model, not measured data. A status note records that the hypothesis was not validated."
                  style={{ maxWidth: "600px", width: "100%" }}
                  className="block"
                />
              </div>
              <figcaption
                className="text-xs leading-relaxed"
                style={{ color: "var(--color-ink-tertiary)" }}
              >
                The sawtooth — a hypothesis from caller behaviour{" "}
                <EvidenceTag type="untested" />. No repeat-chaser in the sample,
                so the loop was never observed. Shown dashed, never as a finding.
              </figcaption>
            </figure>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── 04 THE DISCIPLINE ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="04 — the discipline" />
            <SectionHeading>Testing the model before trusting it</SectionHeading>
            <div className="flex flex-col gap-5">
              <Body>
                Before interviewing anyone, I wrote a research contract committing
                to disconfirmation — naming, in advance, what result would force
                me to change the model. Then I ran three informal interviews with
                people in my own network who&apos;d waited for an NHS referral.
                General referrals, not haematology — so they test the structural
                waiting experience, not condition-specific fear.
              </Body>
              <Body>
                Three people can show that something <em>exists</em>; they
                can&apos;t show how often, or prove anything false. I held that
                line in both directions — the same discipline against
                over-claiming disconfirmation as against over-claiming proof.
              </Body>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── 05 THE FINDING ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="05 — the finding" />
            <SectionHeading>Who this is actually for</SectionHeading>
            <Body className="mb-8">
              The interviews didn&apos;t confirm my model. They{" "}
              <strong style={{ color: "var(--color-ink)" }}>located</strong> it.
              Even three people split into three waiting styles.
            </Body>

            {/* Three waiting styles */}
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-px mb-8"
              style={{ backgroundColor: "var(--color-border)" }}
            >
              {[
                {
                  title: "The passive truster",
                  desc: "Didn't chase. Read silence as \"no news is good news.\"",
                  highlight: false,
                },
                {
                  title: "The uncertainty-amplifier",
                  desc: "Monitored constantly. Read silence as a threat.",
                  highlight: true,
                },
                {
                  title: "The process-frustration waiter",
                  desc: "Distress came from a missed letter — not health fear.",
                  highlight: false,
                },
              ].map((style) => (
                <div
                  key={style.title}
                  className="p-7 relative"
                  style={{
                    backgroundColor: style.highlight
                      ? "#EDF3EC"
                      : "var(--color-canvas)",
                  }}
                >
                  {style.highlight && (
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full mb-3 inline-block"
                      style={{ backgroundColor: "#346538", color: "#fff" }}
                    >
                      designed for this one
                    </span>
                  )}
                  <p
                    className="text-sm font-medium mb-2"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {style.title}
                  </p>
                  <p
                    className="text-sm leading-loose"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {style.desc}
                  </p>
                </div>
              ))}
            </div>

            <Body className="mb-5">
              The amplifier is my persona — corroborated at the structural level,
              though the haematology-specific fear stays inference.{" "}
              <EvidenceTag type="inferred" /> The other two aren&apos;t holes in
              my model; they&apos;re people it was never for, and I&apos;d scoped
              them out from the start. Finding them is evidence the scoping was
              real.
            </Body>
            <Body>
              Then the finding that mattered most, because it cut against my own
              design: if the passive truster copes by <em>not</em> engaging with
              a timeline, an honest horizon could{" "}
              <strong style={{ color: "var(--color-ink)" }}>
                manufacture anxiety
              </strong>{" "}
              in someone who had none. <EvidenceTag type="inferred" /> That
              sharpened the design rather than weakening it: orientation has to
              be something the patient <em>seeks</em>, not something pushed at
              everyone.
            </Body>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── 06 THE DESIGN ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="06 — the design" />
            <SectionHeading>Orientation, not a countdown</SectionHeading>
            <Body className="mb-6">
              One view, not three screens. It answers four questions —{" "}
              <em>
                Where am I? Is this normal? What happens next? Do I need to act?
              </em>{" "}
              — and it&apos;s built to be put down, not monitored. Reassurance
              comes first; the timeframe and the action threshold are demoted to
              layers the patient opens only if they want them.
            </Body>
            <Body className="mb-10">
              What the view really had to solve was its hard <em>states</em>,
              not its happy path. Two carry the whole concept.
            </Body>

            {/* Two screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
              {/* S2 */}
              <div>
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-4"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  S2 — Long but normal
                </p>
                <div
                  className="overflow-hidden rounded-xl mb-3"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "#EEF1F0",
                  }}
                >
                  <iframe
                    src="/case-studies/nhs-referral/screens/nhs_screen_S2.html"
                    title="NHS referral status — state S2: a long but normal wait"
                    style={{
                      width: "100%",
                      height: "680px",
                      border: "none",
                    }}
                    loading="lazy"
                  />
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  Long but normal. The number is framed as normal; position is
                  shown as stage; the &ldquo;why&rdquo; and threshold are pulled,
                  not pushed.
                </p>
              </div>

              {/* S4 */}
              <div>
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-4"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  S4 — Needs checking
                </p>
                <div
                  className="overflow-hidden rounded-xl mb-3"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "#EEF1F0",
                  }}
                >
                  <iframe
                    src="/case-studies/nhs-referral/screens/nhs_screen_S4.html"
                    title="NHS referral status — state S4: referral returned to GP, needs checking"
                    style={{
                      width: "100%",
                      height: "680px",
                      border: "none",
                    }}
                    loading="lazy"
                  />
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  The G3 stall, made visible: amber not red, framed as
                  administrative, one clear action, the returned-to-GP stage
                  named on the tracker.
                </p>
              </div>
            </div>

            <div
              className="p-6 rounded-xl"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                className="text-xs font-mono uppercase tracking-widest mb-3"
                style={{ color: "var(--color-ink-tertiary)" }}
              >
                Key design decisions
              </p>
              <ul
                className="flex flex-col gap-3 text-sm leading-loose"
                style={{ color: "var(--color-ink-secondary)" }}
              >
                {[
                  "Stage, not time — position shown as a pathway stage so the wait is never a countdown to a date that might move.",
                  "Reassurance first — the status card leads with normalisation before surfacing the timeframe.",
                  "Pulled not pushed — the 'why' and action threshold are in expandable layers the patient controls.",
                  "Amber, not red for G3 — the returned-to-GP state is framed as administrative, not a health signal.",
                  "One clear action — when something needs doing, there's a single button and a script for what to say.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                      style={{ backgroundColor: "var(--color-ink-tertiary)" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── 07 THE DECISION ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="07 — the decision" />
            <SectionHeading>The decision, and how I&apos;d know I&apos;m wrong</SectionHeading>
            <Body className="mb-6">
              I won&apos;t claim this works. The two states above rest on bets my
              own research flagged as open: that an honest horizon orients rather
              than starts a countdown, and that the exception state reads as
              process rather than health threat.{" "}
              <EvidenceTag type="assumed" /> Rendering them doesn&apos;t validate
              them — it makes them concrete enough to test.
            </Body>
            <Body className="mb-10">
              The final artefact is the test itself: a proposed evaluation putting
              S2 and S4 in front of people — amplifiers <em>and</em> passive
              trusters — against the alternatives the design claims to beat,
              measuring what people say <em>first and unprompted</em>, with the
              falsifying results stated in advance.{" "}
              <EvidenceTag type="untested" />
            </Body>

            {/* Pull quote */}
            <blockquote
              className="my-10 p-8 rounded-xl"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                className="font-editorial text-xl sm:text-2xl leading-snug mb-4"
                style={{ color: "var(--color-ink)", letterSpacing: "-0.02em" }}
              >
                &ldquo;I designed for one person — the patient who reads silence
                as threat — and made a specific bet: that telling the truth about
                an unsatisfying wait, framed as normal and offered rather than
                pushed, would orient them rather than frighten them.&rdquo;
              </p>
              <p
                className="text-sm"
                style={{ color: "var(--color-ink-secondary)" }}
              >
                I have not claimed it works. I built it to be tested, stated
                exactly which results would tell me I was wrong, and drew the line
                between what I know, what I infer, and what remains open. That
                line — not a number — is the most honest thing I can show.
              </p>
            </blockquote>
          </section>
        </AnimateIn>
        <Divider />

        {/* ── LIMITATIONS ── */}
        <AnimateIn>
          <section className="mb-16">
            <ChapterLabel label="Limitations — each one a choice" />
            <SectionHeading>What I didn&apos;t prove</SectionHeading>
            <div className="flex flex-col gap-0" style={{ borderTop: "1px solid var(--color-border)" }}>
              {[
                {
                  key: "scope",
                  text: "One persona, one journey. A focused, defensible argument over a broad, shallow one — and the research evidenced that the other waiting styles are genuinely distinct.",
                },
                {
                  key: "sample",
                  text: "Three network interviews, non-haematology. They validate structural mechanics, not condition-specific fear; every interview claim is kept to existence, never frequency.",
                },
                {
                  key: "the 14-day insight",
                  text: "Operational, not validated. It comes from the calls I fielded; my interviews didn't reach it. It informs the design under that label.",
                },
                {
                  key: "excluded",
                  text: "The digitally-excluded patient. A real, arguably larger problem — a separate project, named rather than hidden.",
                },
                {
                  key: "data",
                  text: "All durations and thresholds are illustrative. The real version depends on the Trust exposing triage-to-booking times — a stated dependency of the design.",
                },
              ].map((lim) => (
                <div
                  key={lim.key}
                  className="grid grid-cols-1 sm:grid-cols-4 gap-4 py-6"
                  style={{ borderBottom: "1px solid var(--color-border)" }}
                >
                  <div>
                    <span
                      className="text-xs font-mono uppercase tracking-widest"
                      style={{ color: "var(--color-ink-tertiary)" }}
                    >
                      {lim.key}
                    </span>
                  </div>
                  <p
                    className="sm:col-span-3 text-sm leading-loose"
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {lim.text}
                  </p>
                </div>
              ))}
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
              href="/work/case-studies/heelface"
              className="text-sm font-medium transition-colors duration-150 cursor-pointer"
              style={{ color: "var(--color-ink-secondary)" }}
            >
              &larr; HeelFace
            </Link>
          </div>
        </AnimateIn>

      </div>
    </div>
  );
}
