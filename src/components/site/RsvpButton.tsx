"use client";

import { useId, useState, type FormEvent } from "react";
import { Ticket } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";

type RsvpButtonProps = {
  event: string;
  date: string;
  description?: string;
  label?: string;
  className?: string;
};

const DEFAULT_CLASS = "btn btn-primary-dark";

export function RsvpButton({
  event,
  date,
  description = "Preview flow only — live RSVP submission is coming soon.",
  label = "RSVP (Sample)",
  className = DEFAULT_CLASS,
}: RsvpButtonProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const uid = useId();

  function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    const data = new FormData(formEvent.currentTarget);
    const name = String(data.get("name") ?? "").trim();

    setOpen(false);
    toast({
      title: name ? `Sample preview saved for ${name}` : "Sample preview",
      description: `${event} · ${date}. Live RSVP registration is coming soon — no data was sent.`,
      tone: "info",
    });
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <Ticket size={16} aria-hidden="true" />
        {label}
      </button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={event}
        description={description}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="rounded-[8px] border border-border-light bg-ivory p-3 text-sm text-espresso">
            <strong>Coming soon:</strong> Live RSVP registration and email
            confirmations are not yet connected. Submitting below only previews
            the confirmation message locally.
          </p>
          <div>
            <label htmlFor={`${uid}-name`} className="field-label">
              Full name
            </label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. Aarav Sharma"
              className="field"
            />
          </div>
          <div>
            <label htmlFor={`${uid}-roll`} className="field-label">
              Roll number (optional preview)
            </label>
            <input
              id={`${uid}-roll`}
              name="roll"
              type="text"
              pattern="^[0-9]{2}[a-zA-Z][0-9]{6,8}$"
              title="Use your roll number, for example 23f2001928"
              placeholder="e.g. 23f2001928"
              autoComplete="off"
              className="field uppercase"
            />
          </div>
          <button type="submit" className="btn btn-primary-light w-full">
            Preview confirmation (Coming soon)
          </button>
        </form>
      </Dialog>
    </>
  );
}
