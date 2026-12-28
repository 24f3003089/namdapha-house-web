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

    // Formula A: 10% GAA + 20% Quiz 1 + 30% Quiz 2 + 40% Final
    const lockedA = 0.1 * g + 0.2 * a + 0.3 * b;
    const requiredA = (goal - lockedA) / 0.4;

    // Formula B: 10% GAA + 20% Best Quiz + 70% Final
    const lockedB = 0.1 * g + 0.2 * Math.max(a, b);
    const requiredB = (goal - lockedB) / 0.7;

    // Always pair locked marks and required end-term from the SAME winning formula
    const bestFormula: "A" | "B" = requiredA <= requiredB ? "A" : "B";
    const locked = bestFormula === "A" ? lockedA : lockedB;
    const required = bestFormula === "A" ? requiredA : requiredB;

    return {
      goal,
      bestFormula,
      lockedA,
      lockedB,
      requiredA,
      requiredB,
      locked,
      required,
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
      className="card-light scroll-mt-24"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3
            id="predictor-title"
            className="font-display text-2xl font-semibold text-espresso"
          >
            Course grade predictor
          </h3>
          <p className="mt-1 text-sm text-espresso-muted">
            Required end-term score computed consistently from the better of
            Formula A or Formula B.
          </p>
        </div>
        <span className="tag border border-oxblood-200 bg-oxblood-50 text-oxblood-700">
          Using Formula {result.bestFormula}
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

      {/* Consistent Winning-Formula Summary */}
      <div
        className="mb-6 rounded-[12px] border border-border-light bg-ivory p-5"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-espresso-muted">
              Locked before final (Formula {result.bestFormula})
            </p>
            <p className="mt-1 font-display text-3xl font-semibold text-espresso">
              {result.locked.toFixed(1)}{" "}
              <span className="font-sans text-base font-normal text-espresso-muted">
                / 100
              </span>
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-sm font-medium text-espresso-muted">
              Needed in end-term for {targetLabel} (Formula {result.bestFormula})
            </p>
            {result.secured ? (
              <p className="mt-1 inline-flex items-center gap-1.5 font-display text-3xl font-semibold text-espresso">
                <Sparkles size={20} className="text-gold-700" aria-hidden="true" />
                Secured
              </p>
            ) : result.unreachable ? (
              <p className="mt-1 font-display text-3xl font-semibold text-oxblood-700">
                Not reachable ({Math.ceil(result.required)} / 100)
              </p>
            ) : (
              <p className="mt-1 font-display text-3xl font-semibold text-oxblood-700">
                {Math.ceil(result.required)}{" "}
                <span className="font-sans text-base font-normal text-espresso-muted">
                  / 100
                </span>
              </p>
            )}
          </div>
        </div>

        <div
          className="mt-4 h-2.5 overflow-hidden rounded-full border border-border-light bg-ivory-soft"
          role="progressbar"
          aria-valuenow={Math.min(
            100,
            Math.round((result.locked / result.goal) * 100),
          )}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Locked marks under Formula ${result.bestFormula} toward ${targetLabel}`}
        >
          <div
            className="h-full rounded-full bg-ember transition-[width] duration-200"
            style={{
              width: `${Math.min(
                100,
                Math.max(0, (result.locked / result.goal) * 100),
              )}%`,
            }}
          />
        </div>
      </div>

      {/* Both Formulas Shown Independently */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div
          className={`rounded-[12px] border p-4 text-sm leading-relaxed ${
            result.bestFormula === "A"
              ? "border-oxblood bg-oxblood-50"
              : "border-border-light bg-ivory-soft"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-espresso">Formula A</p>
            {result.bestFormula === "A" ? (
              <span className="tag bg-oxblood text-ivory">Best path</span>
            ) : null}
          </div>
          <p className="mt-1 text-espresso-muted">
            10% GAA + 20% Quiz 1 + 30% Quiz 2 + 40% final
          </p>
          <p className="mt-2 font-mono text-xs text-espresso">
            Locked: <strong>{result.lockedA.toFixed(1)}</strong> · Needs final:{" "}
            <strong>
              {result.requiredA <= 0
                ? "0 (secured)"
                : result.requiredA > 100
                  ? `${Math.ceil(result.requiredA)} (over 100)`
                  : Math.ceil(result.requiredA)}
            </strong>
          </p>
        </div>

        <div
          className={`rounded-[12px] border p-4 text-sm leading-relaxed ${
            result.bestFormula === "B"
              ? "border-oxblood bg-oxblood-50"
              : "border-border-light bg-ivory-soft"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-espresso">Formula B</p>
            {result.bestFormula === "B" ? (
              <span className="tag bg-oxblood text-ivory">Best path</span>
            ) : null}
          </div>
          <p className="mt-1 text-espresso-muted">
            10% GAA + 20% best quiz + 70% final
          </p>
          <p className="mt-2 font-mono text-xs text-espresso">
            Locked: <strong>{result.lockedB.toFixed(1)}</strong> · Needs final:{" "}
            <strong>
              {result.requiredB <= 0
                ? "0 (secured)"
                : result.requiredB > 100
                  ? `${Math.ceil(result.requiredB)} (over 100)`
                  : Math.ceil(result.requiredB)}
            </strong>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={reset}
          className="btn btn-secondary-light"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset sample scores
        </button>
        <p className="inline-flex items-center gap-1.5 text-sm text-espresso-muted">
          <Calculator size={15} aria-hidden="true" />
          Always confirm against your official course grading document.
        </p>
      </div>
    </section>
  );
}
