"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type FormState = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState("sending");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          company: formData.get("company"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Message could not be sent.");
      form.reset();
      setState("sent");
      setMessage("Your message was delivered! Thanks for reaching out.");
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Message could not be sent. Please email priyanshuraj20112005@gmail.com directly."
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            placeholder="Your name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label>
        Message
        <textarea
          name="message"
          rows={4}
          minLength={10}
          maxLength={5000}
          required
          placeholder="Tell me about the role, project, or idea..."
        />
      </label>

      <label className="honeypot" aria-hidden="true">
        Company website
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          className="neo-pill neo-pill-cobalt"
          type="submit"
          disabled={state === "sending"}
        >
          {state === "sending"
            ? "Sending..."
            : state === "sent"
            ? "Message Sent ✓"
            : "Send Message"}
          <ArrowUpRight size={15} />
        </button>

        {message && (
          <p className={`form-status ${state}`} role="status" aria-live="polite">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
