
"use client";

import { useState, type FormEvent } from "react";

const EMAIL = "vivekvadher.vv@gmail.com";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Portfolio message from ${name}`
    );

    const body = encodeURIComponent(
      `${message}\n\n- ${name} (${email})`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setSent(true);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="contact-field">
        <span>Name</span>
        <input
          required
          name="name"
          type="text"
          placeholder="Your name"
          autoComplete="name"
        />
      </label>

      <label className="contact-field">
        <span>Email</span>
        <input
          required
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
        />
      </label>

      <label className="contact-field">
        <span>Message</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Tell me about your project..."
        />
      </label>

      <button className="contact-submit" type="submit">
        <span>Send Message</span>
        <span aria-hidden="true">↗</span>
      </button>

      {sent && (
        <p className="contact-form-status" role="status">
          Opening your email app…
        </p>
      )}
    </form>
  );
}
