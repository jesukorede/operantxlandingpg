"use client";

import { useState } from "react";

type PilotFormProps = {
  toEmail: string;
};

export default function PilotForm({ toEmail }: PilotFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Machine owner");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="mt-5 grid gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("submitting");
        setError(null);

        try {
          const resp = await fetch("/api/pilot", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, role, notes, toEmail }),
          });

          const data = (await resp.json().catch(() => null)) as
            | { ok?: boolean; error?: string }
            | null;

          if (!resp.ok || !data?.ok) {
            setStatus("error");
            setError(data?.error ?? "Something went wrong. Please try again.");
            return;
          }

          setStatus("success");
          setName("");
          setEmail("");
          setRole("Machine owner");
          setNotes("");
        } catch {
          setStatus("error");
          setError("Network error. Please try again.");
        }
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="text-xs font-medium text-zinc-200">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white placeholder:text-zinc-400 outline-none ring-0 focus:border-white/25"
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label className="grid gap-1">
          <span className="text-xs font-medium text-zinc-200">Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white placeholder:text-zinc-400 outline-none ring-0 focus:border-white/25"
            placeholder="you@company.com"
            autoComplete="email"
            inputMode="email"
            type="email"
          />
        </label>
      </div>

      <label className="grid gap-1">
        <span className="text-xs font-medium text-zinc-200">I am a…</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white outline-none ring-0 focus:border-white/25"
        >
          <option className="bg-zinc-950" value="Machine owner">
            Machine owner
          </option>
          <option className="bg-zinc-950" value="Operator / engineer">
            Operator / engineer
          </option>
          <option className="bg-zinc-950" value="Business / customer">
            Business / customer
          </option>
          <option className="bg-zinc-950" value="Partner / ecosystem">
            Partner / ecosystem
          </option>
        </select>
      </label>

      <label className="grid gap-1">
        <span className="text-xs font-medium text-zinc-200">Notes (optional)</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-24 w-full resize-none rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-400 outline-none ring-0 focus:border-white/25"
          placeholder="What machine/services or pilot context do you have in mind?"
        />
      </label>

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Sending..." : "Join the Pilot"}
        </button>
      </div>

      {status === "success" ? (
        <p className="text-xs leading-5 text-emerald-200">
          Submitted. We’ll get back to you shortly.
        </p>
      ) : null}

      {status === "error" ? (
        <p className="text-xs leading-5 text-red-200">
          {error ?? "Something went wrong."}
        </p>
      ) : null}

      <p className="text-xs leading-5 text-zinc-300">
        Submissions are emailed to {toEmail}.
      </p>
    </form>
  );
}
