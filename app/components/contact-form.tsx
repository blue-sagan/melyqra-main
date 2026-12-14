"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export function ContactForm() {
  const [briefHref, setBriefHref] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const brief = [
      "Hello Melyqra Tech, I would like to discuss a project.",
      "Name: " + name,
      "Email: " + email,
      "Area of interest: " + service,
      "Project brief: " + message,
    ].join("\n");

    setBriefHref("https://wa.me/254747325843?text=" + encodeURIComponent(brief));
  }

  return (
    <div>
      {briefHref ? (
        <div role="status" className="border border-[#c8d6c5] bg-[#edf3e9] p-6">
          <p className="text-sm font-bold text-forest">Your project brief is ready.</p>
          <p className="mt-2 text-sm leading-6 text-muted">Continue to WhatsApp to send it to our team. Your message has not been sent yet.</p>
          <a className="button-dark mt-5" href={briefHref} target="_blank" rel="noopener noreferrer">Continue to WhatsApp <span aria-hidden="true">↗</span></a>
          <button type="button" className="ml-4 mt-5 text-xs font-semibold text-muted underline underline-offset-4" onClick={() => setBriefHref("")}>Edit brief</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-xs font-semibold text-ink">
              Your name
              <input className="form-control" name="name" autoComplete="name" placeholder="Name" minLength={2} required />
            </label>
            <label className="grid gap-2 text-xs font-semibold text-ink">
              Work email
              <input className="form-control" type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
            </label>
          </div>
          <label className="grid gap-2 text-xs font-semibold text-ink">
            What do you need?
            <select className="form-control" name="service" defaultValue="" required>
              <option value="" disabled>Select a service</option>
              <option>Custom software development</option>
              <option>AI and workflow automation</option>
              <option>Digital product engineering</option>
              <option>Systems integration</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="grid gap-2 text-xs font-semibold text-ink">
            Tell us about the project
            <textarea className="form-control min-h-32 resize-y" name="message" placeholder="What are you trying to build or improve?" minLength={10} required />
          </label>
          <button type="submit" className="button-primary w-full sm:w-fit">Prepare project brief <span aria-hidden="true">↗</span></button>
          <p className="text-[11px] leading-5 text-muted">This form prepares a message for WhatsApp. Nothing is sent until you choose to continue.</p>
        </form>
      )}
    </div>
  );
}
