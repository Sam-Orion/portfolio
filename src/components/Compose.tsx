"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { useReveal } from "./Reveal";

/** Opens a pre-filled draft in the visitor's own mail app. */
export default function Compose() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { ref, seen } = useReveal<HTMLFormElement>();

  return (
    <form
      ref={ref}
      className={`compose rv${seen ? " in" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        const subject = `Hello from ${name.trim() || "a visitor"}`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      }}
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        autoComplete="name"
        aria-label="Your name"
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="What are you building?"
        aria-label="Message"
      />
      <button type="submit">Open a draft in my mail app</button>
    </form>
  );
}
