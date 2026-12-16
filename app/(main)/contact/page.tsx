"use client";

import { useState } from "react";
import Container from "@/components/Container";
import Input from "@/components/Input";
import Button from "@/components/Button";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <Container className="py-16">
      <h1 className="text-4xl font-bold">Contact Us</h1>

      <p className="mt-3 text-muted">
        Have a question or suggestion? Send us a message.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_2fr]">
        <div className="space-y-3 rounded-2xl bg-surface p-6 shadow-sm dark:bg-slate-800">
          <p>📧 info@travelgo.az</p>
          <p>📞 +994 12 444 44 44</p>
          <p>📍 Baku, Azerbaijan</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl bg-surface p-6 shadow-sm dark:bg-slate-800"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />

            <Input
              label="Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <label className="flex flex-col gap-2 text-sm font-medium">
            Message
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your message..."
              className="rounded-lg border border-slate-300 bg-surface px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-600 dark:bg-slate-800"
            />
          </label>

          <Button type="submit" className="w-full">
            Send Message
          </Button>

          {isSent && (
            <p className="text-center text-green-600">
              ✅ Thank you! Your message has been sent.
            </p>
          )}
        </form>
      </div>
    </Container>
  );
}
