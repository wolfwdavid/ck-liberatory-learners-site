import { useState } from "react";
import { contactSchema } from "@/lib/contact-schema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// In Lovable this form calls a server function. GitHub Pages has no server, so this copy
// posts to FormSubmit, which emails the address in the FORMSUBMIT_TARGET repository variable.
const target = (import.meta.env["VITE_FORMSUBMIT_TARGET"] as string | undefined)?.trim();

async function send(data: { name: string; email: string; message: string }) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(target!)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, _subject: "New Liberatory Learners message", _replyto: data.email }),
  });
  if (!res.ok) throw new Error(`FormSubmit ${res.status}`);
}

export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  if (!target)
    return (
      <p className="rounded-2xl border-2 border-dashed border-border bg-card p-6 text-center text-lg">
        Our contact form is being set up. Please check back soon.
      </p>
    );

  if (done)
    return (
      <p className="rounded-2xl border-2 border-border bg-secondary p-6 text-center font-display text-xl font-semibold">
        Thank you! Your message has been sent.
      </p>
    );

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const parsed = contactSchema.safeParse(Object.fromEntries(fd));
        if (!parsed.success) {
          setError(parsed.error.issues[0]?.message ?? "Please check the form");
          return;
        }
        setError(null);
        const { trap, ...data } = parsed.data;
        // A filled trap field means a bot: show success without sending anything.
        if (trap) return setDone(true);
        setPending(true);
        try {
          await send(data);
          setDone(true);
        } catch {
          setError("Something went wrong. Please try again.");
        } finally {
          setPending(false);
        }
      }}
    >
      <input name="trap" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="space-y-1.5">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required maxLength={200} className="border-2 bg-card" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">Email address</Label>
        <Input id="email" name="email" type="email" required maxLength={255} className="border-2 bg-card" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Your Message</Label>
        <Textarea id="message" name="message" required maxLength={5000} rows={5} className="border-2 bg-card" />
      </div>
      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full border-2 border-border bg-accent px-8 py-3 font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
