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

const DEFAULT_CLASS =
  "btn btn-ember px-6 py-3 text-xs uppercase tracking-[0.07em] sm:text-sm";

export function RsvpButton({
  event,
  date,
  description = "Official activity points will be credited to your roll record.",
  label = "Register / RSVP now",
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
      title: name ? `Seat held for ${name}` : "Seat held",
      description: `${event} • ${date}. A confirmation slip would be emailed to your IITM address.`,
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
        <form onSubmit={handleSubmit} className="space-y-3">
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
              placeholder="e.g. Shivesh Satyam"
              className="field"
            />
          </div>
          <div>
            <label htmlFor={`${uid}-roll`} className="field-label">
              IITM BS student roll number
            </label>
            <input
              id={`${uid}-roll`}
              name="roll"
              type="text"
              required
              pattern="^[0-9]{2}[a-zA-Z][0-9]{6,8}$"
              title="Use your roll number, for example 23f2001928"
              placeholder="e.g. 23f2001928"
              autoComplete="off"
              className="field uppercase"
            />
          </div>
          <div>
            <label htmlFor={`${uid}-email`} className="field-label">
              Student email
            </label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="23f2...@study.iitm.ac.in"
              className="field"
            />
          </div>
          <button
            type="submit"
            className="btn mt-2 w-full border-forest-dark bg-forest-base px-4 py-3 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
          >
            Confirm registration &amp; verify ID
          </button>
          <p className="text-center font-mono text-[10px] leading-relaxed text-gray-500">
            Sample flow — nothing leaves this page.
          </p>
        </form>
      </Dialog>
    </>
  );
}
