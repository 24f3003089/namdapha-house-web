import {
  ARENA_EVENTS,
  CERTIFICATES,
  COUNCIL,
  DOMAINS,
  FEATURED_EVENT,
  HOUSE,
  LEADERBOARD,
  VAULT,
} from "@/content/site";
import type { CollectionName } from "@/lib/types";

export type SeedDoc = { id: string } & Record<string, unknown>;

const now = "2026-10-25T09:00:00.000Z";

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const COUNCIL_YEARS = [
  { id: "2026", label: "2026–27", year: 2026, current: true, note: "Sitting council", order: 1 },
  { id: "2025", label: "2025–26", year: 2025, current: false, note: "Archive", order: 2 },
  { id: "2024", label: "Founders '24", year: 2024, current: false, note: "Founding council", order: 3 },
];

const EVENT_DATES: Record<string, { startsAt: string; status: string; seats: number; taken: number }> = {
  "BGMI House Scrimmage: Erangel Showdown": {
    startsAt: "2026-10-31T20:00:00+05:30",
    status: "upcoming",
    seats: 100,
    taken: 74,
  },
  "Kavya: Monsoon in the Valley poetry slam": {
    startsAt: "2026-11-04T19:00:00+05:30",
    status: "upcoming",
    seats: 80,
    taken: 41,
  },
  "Prompt to Pixel: Generative AI Showdown": {
    startsAt: "2026-11-14T20:00:00+05:30",
    status: "upcoming",
    seats: FEATURED_EVENT.seats,
    taken: FEATURED_EVENT.taken,
  },
};

const SEED_WINNERS = [
  {
    id: "win-prompt-to-pixel-2025",
    eventId: "evt-prompt-to-pixel",
    eventTitle: "Prompt to Pixel: Generative AI Showdown",
    studentName: "Ayush Kumar Singh",
    roll: "23f2001844",
    domain: "Geek Squad",
    position: "1st",
    points: 120,
    published: true,
    createdAt: now,
  },
  {
    id: "win-poetry-2025",
    eventId: "evt-kavya-monsoon",
    eventTitle: "Monsoon in the Valley poetry slam",
    studentName: "Sneha Bansal",
    roll: "23f1000842",
    domain: "Kavya",
    position: "1st",
    points: 100,
    published: true,
    createdAt: now,
  },
  {
    id: "win-bgmi-2025",
    eventId: "evt-bgmi-erangel",
    eventTitle: "BGMI House Scrimmage: Erangel Showdown",
    studentName: "Tanvi Rajesh",
    roll: "23f3002910",
    domain: "The Battleground",
    position: "1st",
    points: 90,
    published: true,
    createdAt: now,
  },
];

const SEED_THREADS = [
  {
    id: "thread-welcome",
    title: "Welcome to the Namdapha commons",
    body: "This is the house feed: announcements, congratulations, feedback and the occasional 2 AM doubt. Be kind, be specific, and tag the domain if your post is about an activity.",
    authorUid: "seed",
    authorName: "House Council",
    tag: "announcement",
    pinned: true,
    locked: false,
    hidden: false,
    reactions: 24,
    commentCount: 0,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "thread-paradox",
    title: "Paradox '26 contingent — who is travelling?",
    body: "Collecting names for the campus contingent. Drop your city and whether you can share a room. We will close the list on 20 November.",
    authorUid: "seed",
    authorName: "Meera Iyer",
    tag: "discussion",
    pinned: false,
    locked: false,
    hidden: false,
    reactions: 11,
    commentCount: 0,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "thread-praise",
    title: "Congratulations to the Prompt to Pixel podium",
    body: "Ayush, Devashish and Anik built a full multimodal pipeline in one evening. Verified points are already on the Arena leaderboard.",
    authorUid: "seed",
    authorName: "Satyam Raj",
    tag: "congratulations",
    pinned: false,
    locked: false,
    hidden: false,
    reactions: 38,
    commentCount: 0,
    createdAt: now,
    updatedAt: now,
  },
];

export function buildSeed(): Record<CollectionName, SeedDoc[]> {
  const students = new Map<string, SeedDoc>();

  for (const row of LEADERBOARD) {
    students.set(row.roll, {
      id: row.roll,
      name: row.name,
      roll: row.roll,
      email: `${row.roll}@study.iitm.ac.in`,
      domain: row.domain,
      region: "Unassigned",
      eligible: true,
      createdAt: now,
    });
  }

  for (const members of Object.values(COUNCIL)) {
    for (const member of members) {
      if (students.has(member.roll)) continue;
      students.set(member.roll, {
        id: member.roll,
        name: member.name,
        roll: member.roll,
        email: `${member.roll}@study.iitm.ac.in`,
        domain: member.tag,
        region: "Unassigned",
        eligible: true,
        createdAt: now,
      });
    }
  }

  const activities = LEADERBOARD.map((row, index) => ({
    id: `act-${row.roll}`,
    roll: row.roll,
    studentName: row.name,
    domain: row.domain,
    eventId: "",
    eventTitle: "Season aggregate",
    points: row.points,
    status: "verified",
    source: "spreadsheet",
    note: `Imported from the activities sheet (row ${index + 2})`,
    createdAt: now,
    verifiedBy: "system",
  }));

  return {
    content: [
      {
        id: "site",
        house: { ...HOUSE },
        overview: {
          headline: "Not just a house.",
          subhead: "A community that feels like home in a degree without a campus.",
          intro:
            "Welcome to Namdapha House. While our classmates study scattered across 32 states and 14 countries, we build friendships over 2 AM Discord debugs, local chai meetups, cricket rivalries and inter-house glory.",
          vision:
            "A house where every online learner has a room to walk into — academically honest, socially warm and relentlessly supportive.",
          culture:
            "Four pillars: academic honour, resilience, open commons and camaraderie. Everything we run is measured against them.",
        },
        highlights: [
          { title: "Paradox '25 reunion", body: "Our first full contingent at the Chennai campus.", tag: "Campus" },
          { title: "Ten city chapters", body: "Regional leads running meetups from Patna to Guwahati.", tag: "Regions" },
          { title: "Verified activity points", body: "Every Arena point traces back to a validated record.", tag: "Arena" },
        ],
        disclosure:
          "This is a student-built demo portal. Council names, standings, certificate codes and event listings are illustrative sample data — check the official Namdapha House channels before relying on them.",
        updatedAt: now,
      },
    ],
    councilYears: COUNCIL_YEARS.map((row) => ({ ...row })),
    councilMembers: Object.entries(COUNCIL).flatMap(([yearId, members]) =>
      members.map((member, index) => ({
        id: `cm-${yearId}-${slug(member.name)}`,
        yearId,
        name: member.name,
        role: member.role,
        tag: member.tag,
        roll: member.roll,
        quote: member.quote,
        photoUrl: "",
        accent: member.accent,
        order: index,
      })),
    ),
    domains: DOMAINS.map((domain, index) => ({
      id: slug(domain.name),
      name: domain.name,
      focus: domain.focus,
      description: `${domain.name} runs ${domain.focus.toLowerCase()} for the house.`,
      lead: "",
      active: true,
      order: index,
    })),
    events: ARENA_EVENTS.map((event) => {
      const meta = EVENT_DATES[event.title];
      return {
        id: `evt-${slug(event.title).slice(0, 40)}`,
        title: event.title,
        host: event.host,
        domain: event.host.split(" × ")[0],
        category: event.category,
        startsAt: meta?.startsAt ?? now,
        location: "Online",
        blurb: event.blurb,
        status: meta?.status ?? "upcoming",
        seats: meta?.seats ?? 100,
        taken: meta?.taken ?? 0,
        registrationUrl: "",
        createdAt: now,
      };
    }),
    winners: SEED_WINNERS,
    students: [...students.values()],
    activities,
    resources: VAULT.map((row) => ({
      id: `res-${slug(row.course)}`,
      title: row.course,
      kind: row.kind,
      course: row.course,
      url: "",
      size: row.size,
      visibility: "members",
      domain: "",
      createdAt: now,
    })),
    threads: SEED_THREADS,
    comments: [],
    reports: [],
    users: [],
    certificates: Object.entries(CERTIFICATES).map(([code, value]) => ({
      id: code,
      code,
      studentName: value.student,
      roll: value.roll,
      eventTitle: value.award,
      position: value.award.split("—")[0].trim(),
      domain: "House",
      issuedAt: value.issued,
      issuedBy: "House Council",
      status: "issued",
      note: "",
    })),
    emailTemplates: [
      {
        id: "tpl-winner",
        name: "Winner announcement",
        subject: "You placed {{position}} at {{event}}",
        body:
          "Hi {{name}},\n\nCongratulations — you placed {{position}} at {{event}} and earned {{points}} verified activity points.\n\nYour certificate code is {{code}}. Verify it any time at /verify.\n\n— Namdapha House Council",
        updatedAt: now,
      },
      {
        id: "tpl-event",
        name: "Event reminder",
        subject: "{{event}} starts soon",
        body:
          "Hi {{name}},\n\n{{event}} begins on {{date}}. Join from the Arena page a few minutes early.\n\n— Namdapha House Council",
        updatedAt: now,
      },
    ],
    emailLogs: [],
    auditLogs: [],
  };
}

export const SEED_COLLECTIONS: CollectionName[] = [
  "content",
  "councilYears",
  "councilMembers",
  "domains",
  "events",
  "winners",
  "students",
  "activities",
  "resources",
  "threads",
  "comments",
  "reports",
  "users",
  "certificates",
  "emailTemplates",
  "emailLogs",
  "auditLogs",
];
