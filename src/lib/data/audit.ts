"use client";

import type { Profile } from "@/lib/types";
import { getStore } from "./store";

export async function logAudit(
  profile: Profile | null,
  action: string,
  target: string,
  detail = "",
): Promise<void> {
  try {
    await getStore().add("auditLogs", {
      actorUid: profile?.uid ?? "system",
      actorName: profile?.name ?? "System",
      actorRole: profile?.role ?? "system",
      action,
      target,
      detail,
      createdAt: new Date().toISOString(),
    });
  } catch {
    // Auditing must never break the action the user asked for.
  }
}
