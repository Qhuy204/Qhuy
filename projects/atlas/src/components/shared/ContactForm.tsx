"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export type ContactTopic = "funding" | "platform" | "studio" | "partner" | "city-maturity" | "studio-feedback";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

const baseFields: Field[] = [
  { name: "company", label: "City / Organization", required: true },
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel" },
];

const topicFields: Record<ContactTopic, Field[]> = {
  funding: [
    { name: "region", label: "City or region", placeholder: "e.g. Port Calder, North Coast" },
    {
      name: "program",
      label: "Track of interest",
      type: "select",
      options: ["Not sure yet", "Foundation", "AI Pilot", "Data Readiness", "Autonomous District", "Regional Alliance"],
    },
    { name: "message", label: "Where your city is today, and your questions", type: "textarea" },
  ],
  platform: [
    {
      name: "scale",
      label: "City size",
      type: "select",
      options: ["Town", "Mid-size city", "Metro · Multi-city"],
    },
    {
      name: "message",
      label: "Systems you run today and the problems you want to solve",
      type: "textarea",
      required: true,
    },
  ],
  studio: [
    { name: "learners", label: "Audience", placeholder: "e.g. residents, students, council members" },
    { name: "message", label: "Venue, budget and timeline", type: "textarea", required: true },
  ],
  partner: [{ name: "message", label: "Proposal details", type: "textarea", required: true }],
  "city-maturity": [
    { name: "industry", label: "Department", placeholder: "e.g. Transportation, public works, utilities" },
    { name: "systems", label: "Systems in use", placeholder: "e.g. GIS, asset management, SCADA, spreadsheets" },
    { name: "message", label: "Biggest operational challenge", type: "textarea", required: true },
  ],
  "studio-feedback": [
    {
      name: "rating",
      label: "Overall satisfaction",
      type: "select",
      options: ["Very satisfied", "Satisfied", "Neutral", "Dissatisfied"],
      required: true,
    },
    { name: "message", label: "Comments", type: "textarea" },
  ],
};

const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-subtle focus:border-brand focus:outline-none";

export default function ContactForm({ topic, source }: { topic: ContactTopic; source: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const fields = [...baseFields, ...topicFields[topic]];

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, topic, source }),
    }).catch(() => null);
    setStatus(res?.ok ? "sent" : "error");
  };

  if (status === "sent")
    return (
      <div className="rounded-2xl bg-brand-soft p-8 text-center">
        <p className="text-[20px] font-bold text-ink">Thank you — we’ve received your request.</p>
        <p className="mt-2 text-[15px] text-muted">
          Our team will get back to you within one business day. (Demo form — nothing is actually sent.)
        </p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => (
        <label
          key={f.name}
          className={`block text-[14px] font-semibold text-ink-2 ${f.type === "textarea" ? "sm:col-span-2" : ""}`}
        >
          {f.label}
          {f.required && <span className="ml-0.5 text-brand">*</span>}
          {f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} rows={5} placeholder={f.placeholder} className={inputClass} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required} className={inputClass} defaultValue="">
              <option value="" disabled>
                Select
              </option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              placeholder={f.placeholder}
              className={inputClass}
            />
          )}
        </label>
      ))}
      <label className="flex items-start gap-3 text-[13.5px] leading-relaxed text-muted sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#0891b2]" />
        <span>
          I agree to the collection and use of my personal information as described in the{" "}
          <Link href="/policy/privacy" className="font-semibold text-ink underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-brand px-8 py-4 text-[16px] font-bold text-white hover:bg-brand-hover disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Submit"}
        </button>
        {status === "error" && (
          <p className="text-[14px] font-semibold text-red-600">Something went wrong. Please try again or email us.</p>
        )}
      </div>
    </form>
  );
}
