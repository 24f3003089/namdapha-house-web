import type { Profile, Role } from "./types";

export const ROLES: Role[] = ["super_admin", "web_admin", "moderator", "student"];

export const ROLE_LABEL: Record<Role, string> = {
  super_admin: "Super Admin",
  web_admin: "Web Admin",
  moderator: "Domain Moderator",
  student: "Student",
};

export const ROLE_BLURB: Record<Role, string> = {
  super_admin:
    "Full authority: every division, every admin tool, roles, integrations and audit logs.",
  web_admin:
    "Runs the platform day to day: content, events, winners, resources, certificates and email.",
  moderator:
    "Works inside the domains assigned to them — events, results, points and certificates only.",
  student: "Reads the public house pages and takes part in the Hub community.",
};

export type Action =
  | "content:write"
  | "council:write"
  | "domains:write"
  | "events:write"
  | "winners:write"
  | "points:write"
  | "resources:write"
  | "certificates:write"
  | "emails:write"
  | "moderation:write"
  | "users:write"
  | "users:super"
  | "audit:read"
  | "settings:write";

const WEB_ADMIN_ACTIONS: Action[] = [
  "content:write",
  "council:write",
  "domains:write",
  "events:write",
  "winners:write",
  "points:write",
  "resources:write",
  "certificates:write",
  "emails:write",
  "moderation:write",
  "users:write",
  "audit:read",
];

const MODERATOR_ACTIONS: Action[] = [
  "events:write",
  "winners:write",
  "points:write",
  "certificates:write",
  "emails:write",
  "moderation:write",
];

export function isAdmin(role: Role | undefined): boolean {
  return role === "super_admin" || role === "web_admin";
}

export function isStaff(role: Role | undefined): boolean {
  return isAdmin(role) || role === "moderator";
}

export function can(profile: Profile | null, action: Action): boolean {
  if (!profile || !profile.active) return false;
  if (profile.role === "super_admin") return true;
  if (profile.role === "web_admin") return WEB_ADMIN_ACTIONS.includes(action);
  if (profile.role === "moderator") return MODERATOR_ACTIONS.includes(action);
  return false;
}

/** Moderators are limited to their assigned domains; admins are not. */
export function canAccessDomain(
  profile: Profile | null,
  domain: string | undefined,
): boolean {
  if (!profile || !profile.active) return false;
  if (isAdmin(profile.role)) return true;
  if (profile.role !== "moderator") return false;
  if (!domain) return false;
  return profile.domains.includes(domain);
}

export function visibleDomains(profile: Profile | null, all: string[]): string[] {
  if (!profile) return [];
  if (isAdmin(profile.role)) return all;
  return all.filter((domain) => profile.domains.includes(domain));
}
