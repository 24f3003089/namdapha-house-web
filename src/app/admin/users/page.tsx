"use client";

import { useMemo, useState } from "react";
import { ShieldCheck, Trash2, UserPlus } from "lucide-react";
import {
  AdminPageHeader,
  Badge,
  Field,
  Notice,
  Panel,
  RowActions,
  StatCard,
  TableShell,
  Td,
} from "@/components/admin/AdminUI";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import { getStore } from "@/lib/data/store";
import { logAudit } from "@/lib/data/audit";
import { ROLE_BLURB, ROLE_LABEL, ROLES } from "@/lib/roles";
import { formatDate } from "@/lib/format";
import { DOMAINS } from "@/content/site";
import type { Domain, Profile, Role } from "@/lib/types";

export default function AdminUsersPage() {
  const { profile, mode } = useAuth();
  const { toast } = useToast();
  const { rows } = useCollection<Profile>("users");
  const { rows: domainRows } = useCollection<Domain>("domains");
  const [draft, setDraft] = useState<Profile | null>(null);

  const isSuper = profile?.role === "super_admin";

  const domainNames = useMemo(() => {
    const names = domainRows.length
      ? domainRows.map((row) => row.name)
      : DOMAINS.map((row) => row.name);
    return names;
  }, [domainRows]);

  const people = useMemo(
    () =>
      [...rows].sort(
        (a, b) =>
          Number(b.role !== "student") - Number(a.role !== "student") ||
          (a.name ?? "").localeCompare(b.name ?? ""),
      ),
    [rows],
  );

  function toggleDomain(name: string) {
    if (!draft) return;
    setDraft({
      ...draft,
      domains: draft.domains.includes(name)
        ? draft.domains.filter((item) => item !== name)
        : [...draft.domains, name],
    });
  }

  async function save() {
    if (!profile || !draft) return;
    try {
      if (isSuper) {
        await getStore().patch("users", draft.uid, {
          name: draft.name,
          role: draft.role,
          domains: draft.role === "moderator" ? draft.domains : [],
          active: draft.active,
        });
      } else {
        await getStore().patch("users", draft.uid, {
          name: draft.name,
          active: draft.active,
        });
      }
      await logAudit(
        profile,
        isSuper ? "users:super" : "users:write",
        `users/${draft.uid}`,
        isSuper
          ? `${draft.name} → ${ROLE_LABEL[draft.role]}${draft.domains.length ? ` (${draft.domains.join(", ")})` : ""}`
          : `Updated ${draft.name}`,
      );
      setDraft(null);
      toast({ title: "Profile updated" });
    } catch (error) {
      toast({ title: "Update failed", description: String(error), tone: "error" });
    }
  }

  async function remove(person: Profile) {
    if (!profile || !isSuper) return;
    if (person.uid === profile.uid) {
      toast({ title: "You cannot remove your own account", tone: "error" });
      return;
    }
    if (!window.confirm(`Remove ${person.name} (${person.email}) from the dashboard?`)) return;
    await getStore().remove("users", person.uid);
    await logAudit(profile, "users:super", `users/${person.uid}`, `Removed ${person.name}`);
    toast({ title: "Profile removed", tone: "info" });
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Access control • Division 3"
        title="People & roles"
        description="Three staff roles, one student role. Super Admins change roles; Web Admins can update names and access; Domain Moderators are scoped to the domains ticked here."
        actions={
          mode === "firebase" ? (
            <a
              href="https://console.firebase.google.com"
              target="_blank"
              rel="noreferrer noopener"
              className="btn border-forest-base bg-white px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm hover:bg-sand-100"
            >
              <UserPlus size={14} aria-hidden="true" />
              Create login in Firebase
            </a>
          ) : null
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Accounts" value={people.length} />
        <StatCard label="Super Admins" value={people.filter((row) => row.role === "super_admin").length} />
        <StatCard label="Web Admins" value={people.filter((row) => row.role === "web_admin").length} />
        <StatCard label="Moderators" value={people.filter((row) => row.role === "moderator").length} />
      </div>

      {!isSuper ? (
        <div className="mb-5">
          <Notice tone="warn">
            Only a Super Admin can change roles or domain scopes. You can still
            update display names and switch access off.
          </Notice>
        </div>
      ) : null}

      {mode === "local" ? (
        <div className="mb-5">
          <Notice tone="info">
            Demo mode has a single built-in Super Admin. In Firebase mode this
            table lists every profile in <code>users</code>; accounts are created
            at <code>/login</code> and arrive as students.
          </Notice>
        </div>
      ) : null}

      <Panel title="Team directory" description="Students can use the Hub but cannot open the dashboard">
        <TableShell
          headers={["Person", "Role", "Domains", "Joined", "Status", ""]}
          isEmpty={!people.length}
          empty="No profiles found yet. Sign in once to create your own."
        >
          {people.map((person) => (
            <tr key={person.uid}>
              <Td>
                <p className="font-bold text-forest-dark">
                  {person.name}
                  {person.uid === profile?.uid ? (
                    <span className="ml-1.5 font-mono text-[9px] text-forest-700">(you)</span>
                  ) : null}
                </p>
                <p className="font-mono text-[10px] text-gray-500">{person.email}</p>
              </Td>
              <Td>
                <Badge
                  tone={
                    person.role === "super_admin"
                      ? "amber"
                      : person.role === "web_admin"
                        ? "forest"
                        : person.role === "moderator"
                          ? "blue"
                          : "gray"
                  }
                >
                  {ROLE_LABEL[person.role]}
                </Badge>
              </Td>
              <Td className="font-mono text-[10px]">
                {person.role === "moderator"
                  ? person.domains.join(", ") || "none"
                  : "all"}
              </Td>
              <Td className="font-mono text-[10px]">{formatDate(person.createdAt)}</Td>
              <Td>
                <Badge tone={person.active ? "forest" : "red"}>
                  {person.active ? "active" : "paused"}
                </Badge>
              </Td>
              <Td>
                <RowActions>
                  <button
                    type="button"
                    onClick={() => setDraft(person)}
                    className="rounded-md border border-forest-base/30 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-800 hover:bg-sand-100"
                  >
                    Edit
                  </button>
                  {isSuper && person.uid !== profile?.uid ? (
                    <button
                      type="button"
                      onClick={() => remove(person)}
                      aria-label={`Remove ${person.name}`}
                      className="grid h-6 w-6 place-items-center rounded-md border border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
                    >
                      <Trash2 size={11} />
                    </button>
                  ) : null}
                </RowActions>
              </Td>
            </tr>
          ))}
        </TableShell>
      </Panel>

      <Dialog
        open={Boolean(draft)}
        onClose={() => setDraft(null)}
        title="Edit profile"
        description={draft ? draft.email : ""}
        eyebrow="People & roles"
      >
        {draft ? (
          <div className="space-y-3">
            <Field label="Display name">
              <input
                className="field"
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
              />
            </Field>
            <Field label="Role" hint={ROLE_BLURB[draft.role]}>
              <select
                className="field"
                value={draft.role}
                disabled={!isSuper}
                onChange={(event) => {
                  const role = event.target.value as Role;
                  setDraft({
                    ...draft,
                    role,
                    domains: role === "moderator" ? draft.domains : [],
                  });
                }}
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {ROLE_LABEL[role]}
                  </option>
                ))}
              </select>
            </Field>
            {draft.role === "moderator" ? (
              <fieldset>
                <legend className="field-label">Assigned domains</legend>
                <div className="grid max-h-44 grid-cols-2 gap-1 overflow-y-auto rounded-lg border border-gray-200 p-2">
                  {domainNames.map((name) => (
                    <label
                      key={name}
                      className="flex cursor-pointer items-center gap-1.5 text-[11px] text-forest-dark"
                    >
                      <input
                        type="checkbox"
                        checked={draft.domains.includes(name)}
                        disabled={!isSuper}
                        onChange={() => toggleDomain(name)}
                        className="h-3.5 w-3.5 accent-forest-700"
                      />
                      {name}
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
            <label className="flex items-center gap-2 font-mono text-[11px] font-semibold text-forest-dark">
              <input
                type="checkbox"
                checked={draft.active}
                onChange={(event) => setDraft({ ...draft, active: event.target.checked })}
                className="h-4 w-4 accent-forest-700"
              />
              Dashboard access active
            </label>
            <p className="flex items-start gap-1.5 rounded-lg border border-forest-base/20 bg-sand-100 px-2.5 py-2 font-mono text-[10px] leading-relaxed text-gray-600">
              <ShieldCheck size={12} className="mt-0.5 shrink-0" aria-hidden="true" />
              Firestore rules enforce the same limits, so a moderator cannot edit
              content or other people even if they call the API directly.
            </p>
            <button
              type="button"
              onClick={save}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
            >
              Save profile
            </button>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
