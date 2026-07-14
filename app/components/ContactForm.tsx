"use client";

import { useState } from "react";
import { Arrow } from "./ui";
import { site } from "@/lib/site";

const services = [
  "Digital Consulting",
  "Custom Software",
  "Web & Mobile Apps",
  "AI & Automation",
  "Branding & UI/UX",
  "SKANI / Virtual Tours",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [selected, setSelected] = useState<string[]>([]);

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggle = (s: string) =>
    setSelected((sel) => (sel.includes(s) ? sel.filter((x) => x !== s) : [...sel, s]));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend yet: compose an email the visitor can send from their client.
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Interested in: ${selected.join(", ") || "—"}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `New enquiry from ${form.name || "website"}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="contact-form-wrap style-2">
      <div className="section-title three text-center">
        <h2>Collaborate with Us!</h2>
        <p>
          We&rsquo;d love to hear from you — whether you have a question about our services or want to
          discuss a new project.
        </p>
      </div>
      <svg className="divider" height="6" viewBox="0 0 696 6" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM691 3.5L696 5.88675V0.113249L691 2.5V3.5ZM4.5 3.5H691.5V2.5H4.5V3.5Z" />
      </svg>
      <form onSubmit={onSubmit}>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="form-inner">
              <label>Full Name</label>
              <input type="text" placeholder="Jane Doe" value={form.name} onChange={update("name")} required />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-inner">
              <label>Company</label>
              <input type="text" placeholder="Your organization" value={form.company} onChange={update("company")} />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-inner">
              <label>Company Email</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={update("email")} required />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-inner">
              <label>Phone</label>
              <input type="text" placeholder="+255 ..." value={form.phone} onChange={update("phone")} />
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-inner2">
              <label>How can We Assist You?</label>
              <ul>
                {services.map((s, i) => (
                  <li key={s}>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`contactCheck${i}`}
                        checked={selected.includes(s)}
                        onChange={() => toggle(s)}
                      />
                      <label className="form-check-label" htmlFor={`contactCheck${i}`}>
                        {s}
                      </label>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-inner">
              <label>Message</label>
              <textarea placeholder="Write your enquiry..." value={form.message} onChange={update("message")} required />
            </div>
          </div>
        </div>
        <div className="form-inner2 two">
          <div className="form-check">
            <input className="form-check-input" type="checkbox" id="contactAgree" required />
            <label className="form-check-label" htmlFor="contactAgree">
              By submitting, you agree to our <span>privacy policy &amp; terms</span>.
            </label>
          </div>
        </div>
        <button type="submit" className="primary-btn3 btn-hover" style={{ border: "none" }}>
          Submit Now
          <Arrow />
          <span></span>
        </button>
        {sent ? (
          <p style={{ marginTop: 16 }}>
            Thanks! Your email app should open with your message ready to send. You can also reach us on{" "}
            <a href={site.whatsapp}>WhatsApp</a>.
          </p>
        ) : null}
      </form>
    </div>
  );
}
