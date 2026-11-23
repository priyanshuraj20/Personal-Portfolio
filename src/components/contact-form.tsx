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
      setMessage("Your message was accepted by the email service. Thanks for reaching out.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Message could not be sent. Please email me directly.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Name<input name="name" autoComplete="name" maxLength={100} required placeholder="Your name" /></label>
      <label>Email<input type="email" name="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" /></label>
      <label>Message<textarea name="message" rows={5} minLength={10} maxLength={5000} required placeholder="What would you like to talk about?" /></label>
      <label className="honeypot" aria-hidden="true">Company website<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <button className="button button-light" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : state === "sent" ? "Message submitted" : "Send message"}<ArrowUpRight size={16} />
      </button>
      <p className={`form-status ${state}`} role="status" aria-live="polite">{message}</p>
      <p className="form-fallback">You can also email <a href="mailto:itzpriyanshudev@gmail.com">itzpriyanshudev@gmail.com</a>.</p>
    </form>
  );
}
