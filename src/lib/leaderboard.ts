import type { ActivityRecord, LeaderboardRow, Student } from "./types";

/**
 * The single ranking function used by the Arena, the domain leaderboards and
 * the admin dashboard. Only registry-approved students and verified activity
 * records are counted, so every surface agrees on the numbers.
 */
export function buildLeaderboard(
  students: Student[],
  activities: ActivityRecord[],
  domain?: string,
): LeaderboardRow[] {
  const registry = new Map<string, Student>();
  for (const student of students) {
    if (student.eligible) registry.set(student.roll, student);
  }

  const totals = new Map<string, { points: number; events: Set<string>; domains: Map<string, number> }>();

  for (const record of activities) {
    if (record.status !== "verified") continue;
    if (!registry.has(record.roll)) continue;
    if (domain && record.domain !== domain) continue;

    const entry = totals.get(record.roll) ?? {
      points: 0,
      events: new Set<string>(),
      domains: new Map<string, number>(),
    };
    entry.points += Number(record.points) || 0;
    if (record.eventId) entry.events.add(record.eventId);
    entry.domains.set(record.domain, (entry.domains.get(record.domain) ?? 0) + (Number(record.points) || 0));
    totals.set(record.roll, entry);
  }

  const rows: LeaderboardRow[] = [];
  for (const [roll, entry] of totals) {
    const student = registry.get(roll);
    if (!student) continue;
    const topDomain =
      [...entry.domains.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ??
      student.domain;
    rows.push({
      rank: 0,
      roll,
      name: student.name,
      domain: topDomain,
      region: student.region,
      points: entry.points,
      events: entry.events.size,
    });
  }

  rows.sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  rows.forEach((row, index) => {
    row.rank = index + 1;
  });
  return rows;
}

/**
 * Public-safe ranking: the Arena only reads the activity ledger (the student
 * registry holds contact details and stays staff-only). Only verified records
 * are counted, exactly like buildLeaderboard().
 */
export function buildPublicLeaderboard(
  activities: ActivityRecord[],
  domain?: string,
): LeaderboardRow[] {
  const totals = new Map<
    string,
    { name: string; points: number; events: Set<string>; domains: Map<string, number> }
  >();

  for (const record of activities) {
    if (record.status !== "verified") continue;
    if (domain && record.domain !== domain) continue;
    const entry = totals.get(record.roll) ?? {
      name: record.studentName,
      points: 0,
      events: new Set<string>(),
      domains: new Map<string, number>(),
    };
    entry.points += Number(record.points) || 0;
    if (record.eventId) entry.events.add(record.eventId);
    entry.domains.set(
      record.domain,
      (entry.domains.get(record.domain) ?? 0) + (Number(record.points) || 0),
    );
    totals.set(record.roll, entry);
  }

  const rows: LeaderboardRow[] = [];
  for (const [roll, entry] of totals) {
    const topDomain =
      [...entry.domains.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "House";
    rows.push({
      rank: 0,
      roll,
      name: entry.name,
      domain: topDomain,
      region: "",
      points: entry.points,
      events: entry.events.size,
    });
  }

  rows.sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  rows.forEach((row, index) => {
    row.rank = index + 1;
  });
  return rows;
}

export function domainStandings(
  students: Student[],
  activities: ActivityRecord[],
  domains: string[],
): Record<string, LeaderboardRow[]> {
  const result: Record<string, LeaderboardRow[]> = {};
  for (const domain of domains) {
    result[domain] = buildLeaderboard(students, activities, domain);
  }
  return result;
}
