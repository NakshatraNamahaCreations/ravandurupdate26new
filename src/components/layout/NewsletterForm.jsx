"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // no backend yet — swap this for the real subscribe call
    setDone(true);
    setEmail("");
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-1 rounded-full bg-white p-1 shadow-lg shadow-black/25"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-2.5 text-sm text-bark placeholder:text-bark/50 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-accent px-6 py-2.5 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-accent-600"
        >
          Subscribe
        </button>
      </form>

      <p
        aria-live="polite"
        className={`mt-2 text-center text-xs text-accent transition-opacity ${
          done ? "opacity-100" : "opacity-0"
        }`}
      >
        Thank you — you&rsquo;re on the list.
      </p>
    </div>
  );
}
