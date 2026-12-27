"use client";

import { useMemo, useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";

type Row = {
  id: number;
  course: string;
  credits: number;
  grade: number;
};

const GRADE_POINTS = [
  { label: "S (10)", value: 10 },
  { label: "A (9)", value: 9 },
  { label: "B (8)", value: 8 },
  { label: "C (7)", value: 7 },
  { label: "D (6)", value: 6 },
  { label: "E (4)", value: 4 },
] as const;

const INITIAL_ROWS: Row[] = [
  { id: 1, course: "Mathematics II", credits: 4, grade: 9 },
  { id: 2, course: "Statistics I", credits: 4, grade: 10 },
  { id: 3, course: "Programming in Python", credits: 4, grade: 9 },
  { id: 4, course: "English II", credits: 4, grade: 8 },
];

export function CgpaCalculator() {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  const [nextId, setNextId] = useState(5);

  const stats = useMemo(() => {
    const totalCredits = rows.reduce((sum, r) => sum + Math.max(0, Number(r.credits) || 0), 0);
    const weighted = rows.reduce(
      (sum, r) => sum + Math.max(0, Number(r.credits) || 0) * Number(r.grade),
      0,
    );
    return {
      totalCredits,
      cgpa: totalCredits > 0 ? weighted / totalCredits : 0,
    };
  }, [rows]);

  function updateRow(id: number, patch: Partial<Row>) {
    setRows((curr) => curr.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function addRow() {
    setRows((curr) => [
      ...curr,
      { id: nextId, course: `Course ${nextId}`, credits: 4, grade: 9 },
    ]);
    setNextId((n) => n + 1);
  }

  function removeRow(id: number) {
    setRows((curr) => (curr.length > 1 ? curr.filter((r) => r.id !== id) : curr));
  }

  function reset() {
    setRows(INITIAL_ROWS);
    setNextId(5);
  }

  return (
    <section
      aria-labelledby="cgpa-calc-title"
      className="rounded-3xl border border-[#d9c094] bg-[#fffaf0] p-6 text-espresso shadow-[0_12px_32px_-16px_rgba(37,22,17,0.18)] sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3
            id="cgpa-calc-title"
            className="font-display text-2xl font-bold tracking-wide text-espresso"
          >
            CGPA Calculator
          </h3>
          <p className="mt-1 text-sm text-espresso-muted">
            Estimate your IITM BS term GPA or cumulative score using official
            10-point grade weights.
          </p>
        </div>
        <div className="rounded-2xl border border-[#d9c094] bg-ivory px-5 py-3 text-right">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-espresso-muted">
            Projected CGPA
          </p>
          <p className="font-display text-3xl font-bold text-[#9f2d1b]">
            {stats.cgpa.toFixed(2)}
          </p>
          <p className="font-mono text-[10.5px] text-espresso-muted">
            {stats.totalCredits} total credits
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div
            key={row.id}
            className="grid grid-cols-12 items-center gap-2.5 rounded-2xl border border-[#e3cfa8] bg-white p-3"
          >
            <div className="col-span-12 sm:col-span-6">
              <label className="sr-only" htmlFor={`cgpa-course-${row.id}`}>
                Course name
              </label>
              <input
                id={`cgpa-course-${row.id}`}
                type="text"
                value={row.course}
                onChange={(e) => updateRow(row.id, { course: e.target.value })}
                placeholder="Course name"
                className="field"
              />
            </div>
            <div className="col-span-5 sm:col-span-2">
              <label className="sr-only" htmlFor={`cgpa-credits-${row.id}`}>
                Credits
              </label>
              <select
                id={`cgpa-credits-${row.id}`}
                value={row.credits}
                onChange={(e) =>
                  updateRow(row.id, { credits: Number(e.target.value) })
                }
                className="field"
              >
                {[1, 2, 3, 4].map((c) => (
                  <option key={c} value={c}>
                    {c} cr
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-5 sm:col-span-3">
              <label className="sr-only" htmlFor={`cgpa-grade-${row.id}`}>
                Grade
              </label>
              <select
                id={`cgpa-grade-${row.id}`}
                value={row.grade}
                onChange={(e) =>
                  updateRow(row.id, { grade: Number(e.target.value) })
                }
                className="field"
              >
                {GRADE_POINTS.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2 flex justify-end sm:col-span-1">
              <button
                type="button"
                onClick={() => removeRow(row.id)}
                disabled={rows.length <= 1}
                aria-label={`Remove ${row.course}`}
                className="grid h-9 w-9 place-items-center rounded-xl border border-[#e3cfa8] text-espresso-muted transition-colors hover:border-oxblood hover:bg-[#fde8de] hover:text-oxblood disabled:opacity-40"
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-1.5 rounded-full border border-espresso bg-espresso px-4 py-2 text-xs font-bold text-ivory transition-colors hover:bg-oxblood"
        >
          <Plus size={14} aria-hidden="true" />
          Add course
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#c9af83] bg-white px-4 py-2 text-xs font-bold text-espresso transition-colors hover:bg-ivory"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reset sample
        </button>
      </div>
    </section>
  );
}
