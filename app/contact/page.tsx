import type { Metadata } from "next";
import Link from "next/link";
import { AnimateIn } from "@/components/AnimateIn";
import { ContactForm } from "@/components/ContactForm";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Contact — Clive Moyo",
  description:
    "Get in touch to discuss UX opportunities, collaborations, or design conversations.",
};

export default function ContactPage() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <AnimateIn delay={0.05}>
          <p
            className="text-xs font-mono uppercase tracking-widest mb-6"
            style={{ color: "var(--color-ink-secondary)" }}
          >
            Contact
          </p>
        </AnimateIn>
        <AnimateIn delay={0.1}>
          <h1
            className="font-editorial text-5xl sm:text-6xl md:text-7xl mb-8"
            style={{ color: "var(--color-ink)", maxWidth: "18ch" }}
          >
            Let&apos;s start a conversation.
          </h1>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p
            className="text-base leading-loose mb-16"
            style={{ color: "var(--color-ink-secondary)", maxWidth: "52ch" }}
          >
            I&apos;m currently building my UX practice and looking for
            opportunities where I can contribute, learn, and create meaningful
            digital experiences.
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimateIn delay={0.18}>
              <ContactForm />
            </AnimateIn>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2">

            {/* Email */}
            <AnimateIn delay={0.22}>
              <div className="mb-10">
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-4"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  Email
                </p>
                <Link
                  href="mailto:moyo.clive22@gmail.com"
                  className="text-sm font-medium transition-colors duration-150 cursor-pointer"
                  style={{ color: "var(--color-ink)" }}
                >
                  moyo.clive22@gmail.com
                </Link>
              </div>
            </AnimateIn>

            {/* LinkedIn */}
            <AnimateIn delay={0.27}>
              <div
                className="mb-10"
                style={{
                  borderTop: "1px solid var(--color-border)",
                  paddingTop: "2.5rem",
                }}
              >
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-4"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  LinkedIn
                </p>
                <Link
                  href="https://www.linkedin.com/in/clive-m-49ab51162/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium group cursor-pointer transition-colors duration-150"
                  style={{ color: "var(--color-ink)" }}
                  aria-label="LinkedIn — Connect with Clive Moyo"
                >
                  Connect on LinkedIn
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </AnimateIn>

            {/* Response time */}
            <AnimateIn delay={0.32}>
              <div
                style={{
                  borderTop: "1px solid var(--color-border)",
                  paddingTop: "2.5rem",
                }}
              >
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-3"
                  style={{ color: "var(--color-ink-tertiary)" }}
                >
                  Response time
                </p>
                <p
                  className="text-sm leading-loose"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  I aim to respond within 2 business days. For urgent
                  matters, email works fastest.
                </p>
              </div>
            </AnimateIn>

          </div>
        </div>
      </div>
    </div>
  );
}
