"use client";

import { FileText, Lock, ExternalLink } from "lucide-react";
import { VAULT, WHATSAPP_URL } from "@/content/site";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import type { Resource } from "@/lib/types";

const FALLBACK: Resource[] = VAULT.map((row, index) => ({
  id: `vault-${index}`,
  title: row.course,
  kind: row.kind,
  course: row.course,
  url: "",
  size: row.size,
  visibility: "members",
  domain: "",
  createdAt: "",
}));

export function VaultList() {
  const { toast } = useToast();
  const { profile } = useAuth();
  const { rows } = useCollection<Resource>("resources");
  const resources = rows.length ? rows : FALLBACK;

  function request(resource: Resource) {
    if (resource.visibility === "members" && !profile) {
      toast({
        title: "Members only",
        description: "Sign in with your Namdapha account to open the vault link.",
        tone: "info",
      });
      return;
    }
    toast({
      title: "Vault link requested",
      description: `The pinned drive folder for ${resource.title} is shared in the Namdapha WhatsApp community.`,
      tone: "info",
    });
  }

  return (
    <section
      id="pyq-vault"
      aria-labelledby="vault-title"
      className="scroll-mt-32 rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile sm:p-8"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="vault-title" className="text-2xl font-bold text-forest-dark">
            PYQ &amp; notes vault
          </h2>
          <p className="mt-0.5 font-mono text-xs text-gray-500">
            Pooled by seniors, open to every Namdapha member
          </p>
        </div>
        <span className="rounded-md bg-forest-100 px-2.5 py-1 font-mono text-xs font-bold text-forest-800">
          {resources.length} courses
        </span>
      </div>

      <ul className="space-y-2">
        {resources.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-sand-50 p-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-forest-300 bg-forest-100 text-forest-700">
                <FileText size={15} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-forest-dark">
                  {item.title}
                </p>
                <p className="font-mono text-[10px] text-gray-500">
                  {item.kind}
                  {item.size ? ` • ${item.size}` : ""}
                  {item.visibility === "members" ? " • members" : ""}
                </p>
              </div>
            </div>
            {item.url && (item.visibility === "public" || profile) ? (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 rounded-lg border border-forest-base/30 bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold text-forest-700 transition-colors hover:bg-forest-100"
              >
                <ExternalLink size={11} aria-hidden="true" />
                Open
              </a>
            ) : (
              <button
                type="button"
                onClick={() => request(item)}
                className="inline-flex items-center gap-1 rounded-lg border border-forest-base/30 bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold text-forest-700 transition-colors hover:bg-forest-100"
              >
                {item.visibility === "members" && !profile ? (
                  <Lock size={11} aria-hidden="true" />
                ) : null}
                Get link
              </button>
            )}
          </li>
        ))}
        {!resources.length ? (
          <li className="rounded-xl border border-dashed border-forest-base/30 bg-sand-50 p-4 font-mono text-[11px] text-gray-500">
            The vault is being restocked. Check back after the next study pod.
          </li>
        ) : null}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <p className="max-w-xs font-mono text-[10px] leading-relaxed text-gray-500">
          Hosted on the official house drive. Access is granted to verified
          members only.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="btn border-forest-dark bg-forest-base px-4 py-2 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
        >
          Join the community
        </a>
      </div>
    </section>
  );
}
