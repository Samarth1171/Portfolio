"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextArea, TextField } from "@/components/ui/TextField";

const topics = ["Job / internship", "Collaboration", "Something else"] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<(typeof topics)[number] | "">("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formError, setFormError] = useState<string | null>(null);

  if (status === "sent") {
    return (
      <div className="rounded-[16px] border border-[var(--color-border)] p-6">
        <p className="text-[13px] text-[var(--color-muted-text)]">message received</p>
        <h2 className="mt-2 text-[28px] font-semibold">Thanks for reaching out!</h2>
        <p className="mt-2 text-[15px] leading-6">
          Got your message. I’ll get back to you by email.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              setStatus("idle");
              setName("");
              setEmail("");
              setTopic("");
              setMessage("");
            }}
          >
            Send another message
          </Button>
          <Button href="/">Back to Home ↗</Button>
        </div>
      </div>
    );
  }

  const submit = async () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Add your name before sending.";
    if (!email.trim()) next.email = "Add your email so I can reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!topic) next.topic = "Choose what this is about.";
    if (!message.trim()) next.message = "Write a message before sending.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setFormError("Check the highlighted fields and try again.");
      return;
    }

    setStatus("sending");
    setFormError(null);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, website }),
      });
      if (response.status === 429) {
        setStatus("error");
        setFormError("That’s a few messages in a short time. Wait a moment and try again.");
        return;
      }
      if (!response.ok) {
        setStatus("error");
        setFormError("Your message didn’t send. Everything you wrote is still here, so you can try again.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setFormError("You seem to be offline. Your message is still here; try again when you’re connected.");
    }
  };

  return (
    <form
      className="rounded-[16px] border border-[var(--color-border)] p-5 md:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <h2 className="text-[22px] font-semibold">Send a message</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <TextField
          label="Your name"
          placeholder="Your name"
          value={name}
          error={errors.name}
          onChange={(event) => setName(event.target.value)}
        />
        <TextField
          label="Email"
          placeholder="you@example.com"
          value={email}
          error={errors.email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <fieldset className="mt-4">
        <legend className="text-[12px]">What’s this about?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {topics.map((item) => (
            <button
              key={item}
              type="button"
              className={`ui-transition h-11 rounded-full border px-3 text-[13px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${topic === item ? "border-[var(--color-brand)] bg-[var(--color-brand)] font-semibold text-white" : "border-[var(--color-border-strong)] hover:bg-[var(--color-selection-soft)]"}`}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
        {errors.topic ? <p className="mt-1 text-[12px]">{errors.topic}</p> : null}
      </fieldset>
      <div className="mt-4">
        <TextArea
          label="Message"
          placeholder="Tell me what you have in mind…"
          value={message}
          error={errors.message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>
      <label className="sr-only">
        Company
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
      </label>
      <p className="mt-3 text-[12px] text-[var(--color-muted-text)]">
        I’ll only use your email to reply.
      </p>
      {formError ? <p className="mt-2 text-[13px]">{formError}</p> : null}
      <div className="mt-4 flex justify-end">
        <Button type="submit" loading={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message ↗"}
        </Button>
      </div>
    </form>
  );
}
