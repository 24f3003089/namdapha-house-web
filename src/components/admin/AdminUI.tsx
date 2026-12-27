"use client";

import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-col justify-between gap-4 border-b-2 border-forest-base/15 pb-5 lg:flex-row lg:items-end">
      <div className="min-w-0">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-forest-700">
          {eyebrow}
        </p>
        <h1 className="mt-1 font-serif text-4xl leading-none text-forest-dark">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
          {description}
        </p>
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>
      ) : null}
    </header>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border-2 border-forest-base bg-white shadow-tactile-sm ${className}`}
    >
      {title ? (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-forest-base/10 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-forest-dark">{title}</h2>
            {description ? (
              <p className="mt-0.5 font-mono text-[11px] text-gray-500">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "sand",
}: {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "sand" | "forest" | "amber" | "alert";
}) {
  const tones: Record<string, string> = {
    sand: "bg-white border-forest-base",
    forest: "bg-forest-base border-forest-dark text-sand-50",
    amber: "bg-ochre-400 border-ochre-600 text-forest-dark",
    alert: "bg-red-50 border-red-300 text-red-900",
  };
  const muted = tone === "forest" ? "text-sand-300" : "text-gray-600";
  const strong = tone === "forest" ? "text-ochre-400" : "text-forest-dark";
  return (
    <div
      className={`rounded-2xl border-2 p-4 shadow-tactile-sm ${tones[tone]}`}
    >
      <p className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${muted}`}>
        {label}
      </p>
      <p className={`mt-1.5 font-mono text-3xl font-extrabold leading-none ${strong}`}>
        {value}
      </p>
      {hint ? (
        <p className={`mt-2 font-mono text-[10px] leading-relaxed ${muted}`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="field-label">{label}</span>
      {children}
      {hint ? (
        <span className="mt-1 block font-mono text-[10px] leading-relaxed text-gray-500">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 rounded border-2 border-forest-base accent-forest-700"
      />
      <span className="font-mono text-[11px] font-semibold text-forest-dark">
        {label}
      </span>
    </label>
  );
}

const BADGE_TONE: Record<string, string> = {
  forest: "border-forest-300 bg-forest-100 text-forest-800",
  amber: "border-amber-300 bg-amber-100 text-amber-900",
  red: "border-red-300 bg-red-100 text-red-800",
  blue: "border-blue-300 bg-blue-100 text-blue-900",
  gray: "border-gray-300 bg-gray-100 text-gray-700",
};

export function Badge({
  children,
  tone = "gray",
}: {
  children: ReactNode;
  tone?: keyof typeof BADGE_TONE;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${BADGE_TONE[tone]}`}
    >
      {children}
    </span>
  );
}

export function TableShell({
  headers,
  children,
  empty,
  isEmpty,
  label = "Data table",
}: {
  headers: string[];
  children: ReactNode;
  empty: string;
  isEmpty: boolean;
  label?: string;
}) {
  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={label}
      className="overflow-x-auto rounded-xl border border-forest-base/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
    >
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-forest-base/20 bg-sand-100">
            {headers.map((header, index) => (
              <th
                key={`${header}-${index}`}
                scope="col"
                className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-gray-600"
              >
                {header || <span className="sr-only">Actions</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {isEmpty ? (
            <tr>
              <td
                colSpan={headers.length}
                className="px-3 py-8 text-center font-mono text-xs text-gray-500"
              >
                {empty}
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  );
}

export function Td({
  children,
  className = "",
  colSpan,
}: {
  children: ReactNode;
  className?: string;
  colSpan?: number;
}) {
  return (
    <td
      colSpan={colSpan}
      className={`px-3 py-2.5 align-middle text-xs text-gray-700 ${className}`}
    >
      {children}
    </td>
  );
}

export function RowActions({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      {children}
    </div>
  );
}

export function MiniButton({
  children,
  onClick,
  tone = "plain",
  type = "button",
  disabled,
  title,
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: "plain" | "danger" | "solid";
  type?: "button" | "submit";
  disabled?: boolean;
  title?: string;
}) {
  const tones = {
    plain:
      "border-forest-base/30 bg-white text-forest-800 hover:bg-sand-100",
    danger: "border-red-300 bg-red-50 text-red-800 hover:bg-red-100",
    solid: "border-forest-dark bg-forest-base text-sand-50 hover:bg-forest-900",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors disabled:opacity-50 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

export function Loading({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 py-10 font-mono text-xs text-gray-500">
      <Loader2 size={14} className="animate-spin" aria-hidden="true" />
      {label}…
    </div>
  );
}

export function Notice({
  tone = "info",
  children,
}: {
  tone?: "info" | "warn" | "success";
  children: ReactNode;
}) {
  const tones = {
    info: "border-forest-base/25 bg-sand-100 text-forest-900",
    warn: "border-amber-300 bg-amber-50 text-amber-900",
    success: "border-emerald-300 bg-emerald-50 text-emerald-900",
  };
  return (
    <div
      className={`rounded-xl border-2 px-4 py-3 font-mono text-[11px] leading-relaxed ${tones[tone]}`}
    >
      {children}
    </div>
  );
}
