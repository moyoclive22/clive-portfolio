"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      const firstKey = Object.keys(errs)[0];
      document.getElementById(firstKey)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  }

  const inputBase = {
    width: "100%",
    padding: "12px 16px",
    fontSize: "14px",
    lineHeight: "1.6",
    color: "var(--color-ink)",
    backgroundColor: "var(--color-canvas)",
    borderRadius: "6px",
    outline: "none",
    fontFamily: "var(--font-sans)",
    transition: "border-color 150ms",
  };

  const inputStyle = (field: string) => ({
    ...inputBase,
    border: `1px solid ${errors[field] ? "#DC2626" : "var(--color-border)"}`,
  });

  if (status === "sent") {
    return (
      <div
        className="flex flex-col items-start gap-4 p-8"
        style={{
          backgroundColor: "var(--color-pale-green)",
          border: "1px solid var(--color-border)",
          borderRadius: "8px",
        }}
        role="status"
        aria-live="polite"
      >
        <CheckCircle
          size={28}
          weight="fill"
          style={{ color: "var(--color-pale-green-text)" }}
          aria-hidden="true"
        />
        <div>
          <p
            className="text-base font-medium mb-1"
            style={{ color: "var(--color-pale-green-text)" }}
          >
            Message sent
          </p>
          <p
            className="text-sm leading-loose"
            style={{ color: "var(--color-pale-green-text)", opacity: 0.8 }}
          >
            Thanks for reaching out. I&apos;ll get back to you within 2
            business days.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
      {/* Name */}
      <div className="mb-5">
        <label
          htmlFor="name"
          className="block text-sm font-medium mb-2"
          style={{ color: "var(--color-ink)" }}
        >
          Name{" "}
          <span aria-hidden="true" style={{ color: "#DC2626" }}>
            *
          </span>
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Your name"
          autoComplete="name"
          aria-required="true"
          aria-describedby={errors.name ? "name-error" : undefined}
          aria-invalid={!!errors.name}
          style={inputStyle("name")}
        />
        {errors.name && (
          <p
            id="name-error"
            role="alert"
            className="text-xs mt-1.5"
            style={{ color: "#DC2626" }}
          >
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="mb-5">
        <label
          htmlFor="email"
          className="block text-sm font-medium mb-2"
          style={{ color: "var(--color-ink)" }}
        >
          Email{" "}
          <span aria-hidden="true" style={{ color: "#DC2626" }}>
            *
          </span>
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="you@example.com"
          autoComplete="email"
          aria-required="true"
          aria-describedby={errors.email ? "email-error" : undefined}
          aria-invalid={!!errors.email}
          style={inputStyle("email")}
        />
        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="text-xs mt-1.5"
            style={{ color: "#DC2626" }}
          >
            {errors.email}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="mb-8">
        <label
          htmlFor="message"
          className="block text-sm font-medium mb-2"
          style={{ color: "var(--color-ink)" }}
        >
          Message{" "}
          <span aria-hidden="true" style={{ color: "#DC2626" }}>
            *
          </span>
        </label>
        <textarea
          id="message"
          rows={6}
          value={form.message}
          onChange={(e) =>
            setForm((f) => ({ ...f, message: e.target.value }))
          }
          placeholder="Tell me about your project, timeline, and budget..."
          aria-required="true"
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
          style={{
            ...inputStyle("message"),
            resize: "vertical",
            minHeight: "140px",
          }}
        />
        {errors.message && (
          <p
            id="message-error"
            role="alert"
            className="text-xs mt-1.5"
            style={{ color: "#DC2626" }}
          >
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all duration-150 active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        style={{
          backgroundColor: "var(--color-ink)",
          color: "var(--color-canvas)",
          borderRadius: "5px",
        }}
        aria-label={
          status === "sending" ? "Sending message..." : "Send message"
        }
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
