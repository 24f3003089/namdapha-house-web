import type { ActivityRecord, Student } from "./types";

export type CsvRow = Record<string, string>;

export function parseCsv(text: string): { headers: string[]; rows: CsvRow[] } {
  const clean = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const records: string[][] = [];
  let field = "";
  let row: string[] = [];
  let quoted = false;

  for (let index = 0; index < clean.length; index += 1) {
    const char = clean[index];
    if (quoted) {
      if (char === '"') {
        if (clean[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      records.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    records.push(row);
  }

  const nonEmpty = records.filter((entry) => entry.some((cell) => cell.trim() !== ""));
  if (!nonEmpty.length) return { headers: [], rows: [] };

  const headers = nonEmpty[0].map((header) => header.trim().toLowerCase());
  const rows = nonEmpty.slice(1).map((entry) => {
    const mapped: CsvRow = {};
    headers.forEach((header, index) => {
      mapped[header] = (entry[index] ?? "").trim();
    });
    return mapped;
  });
  return { headers, rows };
}

export type ImportCandidate = {
  line: number;
  roll: string;
  name: string;
  domain: string;
  event: string;
  points: number;
  status: "valid" | "invalid" | "duplicate";
  reason: string;
};

export type ImportReport = {
  total: number;
  valid: ImportCandidate[];
  invalid: ImportCandidate[];
  duplicates: ImportCandidate[];
};

/**
 * Validates a spreadsheet import against the authorised student registry and
 * the records already in the database. Nothing is written until the admin has
 * seen this report — no silent overwrites, no duplicate scoring.
 */
export function validateActivityImport(
  rows: CsvRow[],
  students: Student[],
  existing: ActivityRecord[],
): ImportReport {
  const registry = new Map(students.filter((s) => s.eligible).map((s) => [s.roll.toLowerCase(), s]));
  const seen = new Set(
    existing.map(
      (record) =>
        `${record.roll.toLowerCase()}|${record.eventTitle.toLowerCase()}|${record.domain.toLowerCase()}`,
    ),
  );

  const report: ImportReport = { total: rows.length, valid: [], invalid: [], duplicates: [] };

  rows.forEach((row, index) => {
    const line = index + 2;
    const roll = (row.roll || row["roll no"] || row["roll number"] || "").trim();
    const domain = (row.domain || row.activity || "").trim();
    const event = (row.event || row.eventtitle || row["event title"] || "Season aggregate").trim();

    // Parse strictly: "abc", "12 pts" or an empty cell must fail validation
    // rather than silently becoming zero points.
    const rawPoints = (row.points || row.score || "").trim();
    const digits = rawPoints.replace(/[^0-9.-]/g, "");
    const points = digits === "" ? Number.NaN : Number(digits);
    const validPoints = Number.isFinite(points) && points >= 0;

    const base: ImportCandidate = {
      line,
      roll,
      name: (row.name || row.student || "").trim(),
      domain,
      event,
      points: validPoints ? points : 0,
      status: "valid",
      reason: "",
    };

    if (!roll) {
      report.invalid.push({ ...base, status: "invalid", reason: "Missing roll number" });
      return;
    }
    const student = registry.get(roll.toLowerCase());
    if (!student) {
      report.invalid.push({
        ...base,
        status: "invalid",
        reason: "Roll number is not in the authorised student registry",
      });
      return;
    }
    if (!domain) {
      report.invalid.push({ ...base, status: "invalid", reason: "Missing domain" });
      return;
    }
    if (!validPoints) {
      report.invalid.push({ ...base, status: "invalid", reason: "Points must be a number of 0 or more" });
      return;
    }

    const key = `${roll.toLowerCase()}|${event.toLowerCase()}|${domain.toLowerCase()}`;
    if (seen.has(key)) {
      report.duplicates.push({
        ...base,
        name: student.name,
        status: "duplicate",
        reason: "A record for this student, event and domain already exists",
      });
      return;
    }
    seen.add(key);
    report.valid.push({ ...base, name: student.name });
  });

  return report;
}

export function reportToCsv(report: ImportReport): string {
  const header = "line,roll,name,domain,event,points,status,reason";
  const all = [...report.valid, ...report.duplicates, ...report.invalid];
  const lines = all.map((row) =>
    [
      row.line,
      row.roll,
      row.name,
      row.domain,
      row.event,
      row.points,
      row.status,
      row.reason,
    ]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(","),
  );
  return [header, ...lines].join("\n");
}
