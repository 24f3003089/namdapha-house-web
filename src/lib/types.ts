export type Role = "super_admin" | "web_admin" | "moderator" | "student";

export type Profile = {
  uid: string;
  email: string;
  name: string;
  roll?: string;
  role: Role;
  domains: string[];
  active: boolean;
  createdAt: string;
};

export type HouseContent = {
  name: string;
  short: string;
  programme: string;
  motto: string;
  founded: string;
  coords: string;
  location: string;
  members: string;
  events: string;
  communities: number;
  support: string;
  mascot: string;
};

export type OverviewContent = {
  headline: string;
  subhead: string;
  intro: string;
  vision: string;
  culture: string;
};

export type Highlight = {
  title: string;
  body: string;
  tag: string;
};

export type SiteContent = {
  id: "site";
  house: HouseContent;
  overview: OverviewContent;
  highlights: Highlight[];
  disclosure: string;
  updatedAt: string;
};

export type CouncilYear = {
  id: string;
  label: string;
  year: number;
  current: boolean;
  note: string;
  order: number;
};

export type CouncilMember = {
  id: string;
  yearId: string;
  name: string;
  role: string;
  tag: string;
  roll: string;
  quote: string;
  photoUrl: string;
  accent: "forest" | "amber" | "emerald";
  order: number;
};

export type Domain = {
  id: string;
  name: string;
  focus: string;
  description: string;
  lead: string;
  active: boolean;
  order: number;
};

export type EventStatus = "draft" | "upcoming" | "live" | "completed" | "archived";

export type ArenaEvent = {
  id: string;
  title: string;
  host: string;
  domain: string;
  category: "Esports" | "Creative" | "Tech" | "Sports";
  startsAt: string;
  location: string;
  blurb: string;
  status: EventStatus;
  seats: number;
  taken: number;
  registrationUrl: string;
  createdAt: string;
};

export type Winner = {
  id: string;
  eventId: string;
  eventTitle: string;
  studentName: string;
  roll: string;
  domain: string;
  position: string;
  points: number;
  published: boolean;
  createdAt: string;
};

export type Student = {
  id: string;
  name: string;
  roll: string;
  email: string;
  domain: string;
  region: string;
  eligible: boolean;
  createdAt: string;
};

export type ActivityStatus = "pending" | "verified" | "rejected" | "duplicate";

export type ActivityRecord = {
  id: string;
  roll: string;
  studentName: string;
  domain: string;
  eventId: string;
  eventTitle: string;
  points: number;
  status: ActivityStatus;
  source: "manual" | "spreadsheet";
  note: string;
  createdAt: string;
  verifiedBy: string;
};

export type Resource = {
  id: string;
  title: string;
  kind: string;
  course: string;
  url: string;
  size: string;
  visibility: "public" | "members";
  domain: string;
  createdAt: string;
};

export type Thread = {
  id: string;
  title: string;
  body: string;
  authorUid: string;
  authorName: string;
  tag: "announcement" | "discussion" | "congratulations" | "feedback";
  pinned: boolean;
  locked: boolean;
  hidden: boolean;
  reactions: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
};

export type Comment = {
  id: string;
  threadId: string;
  authorUid: string;
  authorName: string;
  body: string;
  hidden: boolean;
  createdAt: string;
};

export type Report = {
  id: string;
  targetType: "thread" | "comment";
  targetId: string;
  threadId: string;
  reason: string;
  detail: string;
  reporterUid: string;
  reporterName: string;
  status: "open" | "resolved" | "dismissed";
  createdAt: string;
};

export type Certificate = {
  id: string;
  code: string;
  studentName: string;
  roll: string;
  eventTitle: string;
  position: string;
  domain: string;
  issuedAt: string;
  issuedBy: string;
  status: "issued" | "revoked";
  note: string;
};

export type EmailTemplate = {
  id: string;
  name: string;
  subject: string;
  body: string;
  updatedAt: string;
};

export type EmailLog = {
  id: string;
  subject: string;
  recipients: string[];
  sentBy: string;
  sentAt: string;
  status: "drafted" | "queued" | "sent" | "failed";
  note: string;
};

export type AuditLog = {
  id: string;
  actorUid: string;
  actorName: string;
  actorRole: Role | "system";
  action: string;
  target: string;
  detail: string;
  createdAt: string;
};

export type CollectionName =
  | "content"
  | "councilYears"
  | "councilMembers"
  | "domains"
  | "events"
  | "winners"
  | "students"
  | "activities"
  | "resources"
  | "threads"
  | "comments"
  | "reports"
  | "users"
  | "certificates"
  | "emailTemplates"
  | "emailLogs"
  | "auditLogs";

export type LeaderboardRow = {
  rank: number;
  roll: string;
  name: string;
  domain: string;
  region: string;
  points: number;
  events: number;
};
