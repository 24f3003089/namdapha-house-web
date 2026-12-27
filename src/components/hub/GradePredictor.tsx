"use client";

import { useMemo, useState } from "react";
import { Calculator, RotateCcw, Sparkles } from "lucide-react";

const GRADES = [
  { label: "S grade", value: 90 },
  { label: "A grade", value: 80 },
  { label: "B grade", value: 70 },
  { label: "C grade", value: 60 },
  { label: "D grade", value: 50 },
  { label: "E grade", value: 40 },
  { label: "P grade (pass)", value: 35 },
] as const;

const SAMPLE = { gaa: "92", q1: "68", q2: "75", target: "90" };

function clampScore(raw: string) {
  const value = Number(raw);
  if (Number.isNaN(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

export function GradePredictor() {
  const [gaa, setGaa] = useState(SAMPLE.gaa);
  const [q1, setQ1] = useState(SAMPLE.q1);
  const [q2, setQ2] = useState(SAMPLE.q2);
  const [target, setTarget] = useState(SAMPLE.target);

  const result = useMemo(() => {
    const g = clampScore(gaa);
    const a = clampScore(q1);
    const b = clampScore(q2);
    const goal = Number(target);

    const lockedA = 0.1 * g + 0.2 * a + 0.3 * b;
    const lockedB = 0.1 * g + 0.2 * Math.max(a, b);
    const requiredA = (goal - lockedA) / 0.4;
    const requiredB = (goal - lockedB) / 0.7;
    const required = Math.min(requiredA, requiredB);
    const locked = Math.max(lockedA, lockedB);

    return {
      lockedA,
      lockedB,
      requiredA,
      requiredB,
      required,
      locked,
      secured: required <= 0,
      unreachable: required > 100,
    };
  }, [gaa, q1, q2, target]);

  const targetLabel =
    GRADES.find((grade) => String(grade.value) === target)?.label ?? "target";

  function reset() {
    setGaa(SAMPLE.gaa);
    setQ1(SAMPLE.q1);
    setQ2(SAMPLE.q2);
    setTarget(SAMPLE.target);
  }

  return (
    <section
      id="grade-predictor"
      aria-labelledby="predictor-title"
      className="scroll-mt-24 rounded-3xl border border-[#d9c094] bg-[#fffaf0] p-6 text-espresso shadow-[0_12px_32px_-16px_rgba(37,22,17,0.18)] sm:p-8"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="predictor-title"
            className="text-2xl font-bold text-forest-dark"
          >
            IITM BS course grade forecaster
          </h2>
          <p className="mt-0.5 font-mono text-xs text-gray-500">
            Required end-term score from your locked-in marks
          </p>
        </div>
        <span className="rounded-md bg-forest-100 px-2.5 py-1 font-mono text-xs font-bold text-forest-800">
          2026 grading rule
        </span>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="calc-gaa" className="field-label">
            GA average (/100)
          </label>
          <input
            id="calc-gaa"
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            value={gaa}
            onChange={(event) => setGaa(event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="calc-q1" className="field-label">
            Quiz 1 (/100)
          </label>
          <input
            id="calc-q1"
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            value={q1}
            onChange={(event) => setQ1(event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="calc-q2" className="field-label">
            Quiz 2 (/100)
          </label>
          <input
            id="calc-q2"
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            value={q2}
            onChange={(event) => setQ2(event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="calc-target" className="field-label">
            Target grade
          </label>
          <select
            id="calc-target"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
            className="field"
          >
            {GRADES.map((grade) => (
              <option key={grade.value} value={grade.value}>
                {grade.label} ({grade.value}+)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className="mb-5 rounded-2xl border border-forest-base/30 bg-sand-100 p-4"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] text-gray-600">
              Marks locked before the end-term
            </p>
            <p className="font-mono text-2xl font-bold text-forest-dark">
              {result.locked.toFixed(1)}{" "}
              <span className="text-sm font-medium text-gray-600">/ 100</span>
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[11px] text-gray-600">
              Needed in the final for {targetLabel}
            </p>
            {result.secured ? (
              <p className="inline-flex items-center gap-1.5 font-mono text-2xl font-bold text-emerald-700">
                <Sparkles size={18} aria-hidden="true" />
                Secured
              </p>
            ) : result.unreachable ? (
              <p className="font-mono text-2xl font-bold text-red-700">
                Not reachable
              </p>
            ) : (
              <p className="font-mono text-2xl font-bold text-emerald-700">
                {Math.ceil(result.required)}{" "}
                <span className="text-sm font-medium text-gray-600">/ 100</span>
              </p>
            )}
          </div>
        </div>

        <div
          className="mt-3 h-2 overflow-hidden rounded-full border border-forest-base/20 bg-white"
          role="progressbar"
          aria-valuenow={Math.min(
            100,
            Math.round((result.locked / Number(target)) * 100),
          )}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Share of the target already locked in"
        >
          <div
            className={`h-full rounded-full ${
              result.secured ? "bg-emerald-500" : "bg-forest-base"
            }`}
            style={{
              width: `${Math.min(
                100,
                Math.max(0, (result.locked / Number(target)) * 100),
              )}%`,
            }}
          />
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-sand-50 p-3 font-mono text-[11px] leading-relaxed text-gray-600">
          <p className="font-bold text-forest-dark">Formula A</p>
          <p>10% GAA + 20% Quiz 1 + 30% Quiz 2 + 40% final</p>
          <p className="mt-1">
            Needs{" "}
            <span className="font-bold text-forest-dark">
              {result.requiredA <= 0
                ? "0"
                : result.requiredA > 100
                  ? "over 100"
                  : Math.ceil(result.requiredA)}
            </span>{" "}
            in the final.
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-sand-50 p-3 font-mono text-[11px] leading-relaxed text-gray-600">
          <p className="font-bold text-forest-dark">Formula B</p>
          <p>10% GAA + 20% best quiz + 70% final</p>
          <p className="mt-1">
            Needs{" "}
            <span className="font-bold text-forest-dark">
              {result.requiredB <= 0
                ? "0"
                : result.requiredB > 100
                  ? "over 100"
                  : Math.ceil(result.requiredB)}
            </span>{" "}
            in the final.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={reset}
          className="btn border-forest-base bg-sand-100 px-4 py-2.5 text-xs text-forest-dark hover:bg-sand-200"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Reset sample scores
        </button>
        <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-gray-500">
          <Calculator size={12} aria-hidden="true" />
          Verify against your course grading sheet.
        </p>
      </div>
    </section>
  );
}
