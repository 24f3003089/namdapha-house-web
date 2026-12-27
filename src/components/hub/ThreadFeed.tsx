"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Flag,
  Heart,
  Lock,
  MessageCircle,
  Pin,
  Plus,
  Send,
  ShieldAlert,
} from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";
import { useCollection } from "@/lib/data/hooks";
import { getStore } from "@/lib/data/store";
import { relativeTime } from "@/lib/format";
import type { Comment, Thread } from "@/lib/types";

const TAGS: Thread["tag"][] = [
  "announcement",
  "discussion",
  "congratulations",
  "feedback",
];

const TAG_TONE: Record<Thread["tag"], string> = {
  announcement: "border-amber-300 bg-amber-100 text-amber-900",
  discussion: "border-forest-300 bg-forest-100 text-forest-800",
  congratulations: "border-emerald-300 bg-emerald-100 text-emerald-900",
  feedback: "border-blue-300 bg-blue-100 text-blue-900",
};

const REPORT_REASONS = [
  "Harassment or personal attack",
  "Spam or advertising",
  "Off-topic",
  "Academic dishonesty",
  "Something else",
];

export function ThreadFeed() {
  const { profile, mode } = useAuth();
  const { toast } = useToast();
  const { rows: threads } = useCollection<Thread>("threads");
  const { rows: comments } = useCollection<Comment>("comments");

  const [tag, setTag] = useState<"all" | Thread["tag"]>("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [newTag, setNewTag] = useState<Thread["tag"]>("discussion");
  const [reply, setReply] = useState("");
  const [reportTarget, setReportTarget] = useState<Thread | null>(null);
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [detail, setDetail] = useState("");
  const [busy, setBusy] = useState(false);

  const visible = useMemo(() => {
    return threads
      .filter((thread) => !thread.hidden)
      .filter((thread) => tag === "all" || thread.tag === tag)
      .sort(
        (a, b) =>
          Number(b.pinned) - Number(a.pinned) ||
          (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
      );
  }, [threads, tag]);

  const commentMap = useMemo(() => {
    const map = new Map<string, Comment[]>();
    for (const comment of comments) {
      if (comment.hidden) continue;
      const list = map.get(comment.threadId) ?? [];
      list.push(comment);
      map.set(comment.threadId, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));
    }
    return map;
  }, [comments]);

  async function createThread(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;
    if (!title.trim() || !body.trim()) {
      toast({ title: "Add a title and a message", tone: "error" });
      return;
    }
    setBusy(true);
    try {
      const id = `thread-${Date.now().toString(36)}`;
      await getStore().put("threads", id, {
        title: title.trim(),
        body: body.trim(),
        authorUid: profile.uid,
        authorName: profile.name,
        tag: newTag,
        pinned: false,
        locked: false,
        hidden: false,
        reactions: 0,
        commentCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      setTitle("");
      setBody("");
      setNewTag("discussion");
      setComposerOpen(false);
      setExpanded(id);
      toast({ title: "Posted to the commons" });
    } catch (error) {
      toast({ title: "Could not post", description: String(error), tone: "error" });
    } finally {
      setBusy(false);
    }
  }

  async function react(thread: Thread) {
    try {
      await getStore().patch("threads", thread.id, {
        reactions: (thread.reactions ?? 0) + 1,
      });
    } catch {
      toast({ title: "Could not react", tone: "error" });
    }
  }

  async function postComment(event: FormEvent<HTMLFormElement>, thread: Thread) {
    event.preventDefault();
    if (!profile || !reply.trim()) return;
    setBusy(true);
    try {
      await getStore().put("comments", `comment-${Date.now().toString(36)}`, {
        threadId: thread.id,
        authorUid: profile.uid,
        authorName: profile.name,
        body: reply.trim(),
        hidden: false,
        createdAt: new Date().toISOString(),
      });
      await getStore().patch("threads", thread.id, {
        commentCount: (thread.commentCount ?? 0) + 1,
        updatedAt: new Date().toISOString(),
      });
      setReply("");
    } catch (error) {
      toast({ title: "Could not comment", description: String(error), tone: "error" });
    } finally {
      setBusy(false);
    }
  }

  async function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile || !reportTarget) return;
    setBusy(true);
    try {
      await getStore().put("reports", `report-${Date.now().toString(36)}`, {
        targetType: "thread",
        targetId: reportTarget.id,
        threadId: reportTarget.id,
        reason,
        detail,
        reporterUid: profile.uid,
        reporterName: profile.name,
        status: "open",
        createdAt: new Date().toISOString(),
      });
      setReportTarget(null);
      setDetail("");
      toast({
        title: "Report sent to the council",
        description: "Moderators will review it from the dashboard.",
      });
    } catch (error) {
      toast({ title: "Could not file the report", description: String(error), tone: "error" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      id="community"
      aria-labelledby="community-title"
      className="scroll-mt-32 rounded-3xl border-2 border-forest-base bg-white p-6 shadow-tactile sm:p-8"
    >
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-forest-800">
            <MessageCircle size={14} aria-hidden="true" />
            The commons
          </p>
          <h2 id="community-title" className="mt-1 text-2xl font-bold text-forest-dark">
            House threads
          </h2>
          <p className="mt-1 max-w-xl text-sm text-gray-600">
            Announcements, congratulations, doubts and feedback. Moderators can
            pin, lock or hide a thread; reports go straight to the dashboard.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile ? (
            <button
              type="button"
              onClick={() => setComposerOpen(true)}
              className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
            >
              <Plus size={14} aria-hidden="true" />
              Start a thread
            </button>
          ) : (
            <a
              href="/login?next=/the-hub"
              className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm hover:bg-forest-900"
            >
              Sign in to post
            </a>
          )}
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter threads by tag"
        className="mb-4 flex flex-wrap gap-1.5"
      >
        <button
          type="button"
          onClick={() => setTag("all")}
          aria-pressed={tag === "all"}
          className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
            tag === "all"
              ? "border-forest-dark bg-forest-base text-sand-50"
              : "border-forest-base/25 bg-sand-50 text-forest-800 hover:bg-sand-100"
          }`}
        >
          All
        </button>
        {TAGS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTag(item)}
            aria-pressed={tag === item}
            className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
              tag === item
                ? "border-forest-dark bg-forest-base text-sand-50"
                : "border-forest-base/25 bg-sand-50 text-forest-800 hover:bg-sand-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {mode === "local" ? (
        <p className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 font-mono text-[10px] leading-relaxed text-amber-900">
          Demo community — threads you post stay in this browser.
        </p>
      ) : null}

      <div aria-live="polite" className="sr-only">
        {visible.length} thread{visible.length === 1 ? "" : "s"} shown.
      </div>

      {visible.length ? (
        <ul className="space-y-3">
          {visible.map((thread) => {
            const isOpen = expanded === thread.id;
            const threadComments = commentMap.get(thread.id) ?? [];
            return (
              <li
                key={thread.id}
                className="rounded-2xl border-2 border-forest-base/20 bg-sand-50 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${TAG_TONE[thread.tag]}`}
                      >
                        {thread.tag}
                      </span>
                      {thread.pinned ? (
                        <span className="inline-flex items-center gap-1 rounded border border-forest-300 bg-forest-100 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-forest-800">
                          <Pin size={9} aria-hidden="true" />
                          pinned
                        </span>
                      ) : null}
                      {thread.locked ? (
                        <span className="inline-flex items-center gap-1 rounded border border-gray-300 bg-gray-100 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-gray-700">
                          <Lock size={9} aria-hidden="true" />
                          locked
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-forest-dark">
                      {thread.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] text-gray-500">
                      {thread.authorName} · {relativeTime(thread.createdAt)}
                    </p>
                    <p
                      className={`mt-2 whitespace-pre-wrap text-sm leading-relaxed text-gray-700 ${
                        isOpen ? "" : "line-clamp-2"
                      }`}
                    >
                      {thread.body}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => void react(thread)}
                      aria-label={`React to ${thread.title}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-forest-base/25 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-700 transition-colors hover:bg-forest-50"
                    >
                      <Heart size={11} aria-hidden="true" />
                      {thread.reactions ?? 0}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExpanded(isOpen ? null : thread.id);
                        setReply("");
                      }}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 rounded-lg border border-forest-base/25 bg-white px-2 py-1 font-mono text-[10px] font-bold text-forest-700 transition-colors hover:bg-forest-50"
                    >
                      <MessageCircle size={11} aria-hidden="true" />
                      {threadComments.length}
                    </button>
                    {profile ? (
                      <button
                        type="button"
                        onClick={() => setReportTarget(thread)}
                        aria-label={`Report ${thread.title}`}
                        className="rounded-lg border border-forest-base/25 bg-white px-2 py-1 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-700"
                      >
                        <Flag size={11} aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </div>

                {isOpen ? (
                  <div className="mt-4 border-t border-dashed border-forest-base/20 pt-3">
                    {threadComments.length ? (
                      <ul className="space-y-2">
                        {threadComments.map((comment) => (
                          <li
                            key={comment.id}
                            className="rounded-xl border border-gray-200 bg-white px-3 py-2"
                          >
                            <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-forest-700">
                              {comment.authorName} · {relativeTime(comment.createdAt)}
                            </p>
                            <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-gray-700">
                              {comment.body}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="font-mono text-[10px] text-gray-500">
                        No replies yet. Be the first to answer.
                      </p>
                    )}

                    {thread.locked ? (
                      <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-gray-100 px-2.5 py-1.5 font-mono text-[10px] font-bold text-gray-700">
                        <Lock size={11} aria-hidden="true" />
                        This thread is locked by a moderator.
                      </p>
                    ) : profile ? (
                      <form
                        onSubmit={(event) => postComment(event, thread)}
                        className="mt-3 flex gap-2"
                      >
                        <label htmlFor={`reply-${thread.id}`} className="sr-only">
                          Reply to {thread.title}
                        </label>
                        <input
                          id={`reply-${thread.id}`}
                          className="field flex-1"
                          value={reply}
                          onChange={(event) => setReply(event.target.value)}
                          placeholder="Add a reply…"
                        />
                        <button
                          type="submit"
                          disabled={busy || !reply.trim()}
                          className="btn shrink-0 border-forest-dark bg-forest-base px-3 py-2 text-xs text-sand-50 shadow-tactile-sm"
                        >
                          <Send size={13} aria-hidden="true" />
                          Reply
                        </button>
                      </form>
                    ) : (
                      <a
                        href="/login?next=/the-hub"
                        className="mt-3 inline-block font-mono text-[10px] font-bold text-forest-700 underline decoration-dotted underline-offset-4"
                      >
                        Sign in to reply →
                      </a>
                    )}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-2xl border-2 border-dashed border-forest-base/30 bg-sand-100 p-6 text-center font-mono text-xs text-gray-600">
          No threads in this tag yet. Start the first one.
        </p>
      )}

      <Dialog
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        title="Start a thread"
        description="Keep it kind and specific. Moderators can pin or hide posts."
        eyebrow="The commons"
      >
        <form onSubmit={createThread} className="space-y-3">
          <label className="block">
            <span className="field-label">Title</span>
            <input
              className="field"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={140}
              required
            />
          </label>
          <label className="block">
            <span className="field-label">Message</span>
            <textarea
              className="field min-h-28"
              value={body}
              onChange={(event) => setBody(event.target.value)}
              required
            />
          </label>
          <label className="block">
            <span className="field-label">Tag</span>
            <select
              className="field"
              value={newTag}
              onChange={(event) => setNewTag(event.target.value as Thread["tag"])}
            >
              {TAGS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            disabled={busy}
            className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
          >
            Post to the commons
          </button>
        </form>
      </Dialog>

      <Dialog
        open={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
        title="Report this thread"
        description={reportTarget?.title}
        eyebrow="Moderation"
      >
        <form onSubmit={submitReport} className="space-y-3">
          <p className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 font-mono text-[10px] leading-relaxed text-amber-900">
            <ShieldAlert size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
            Reports are visible only to the council. False reports are logged too.
          </p>
          <label className="block">
            <span className="field-label">Reason</span>
            <select
              className="field"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            >
              {REPORT_REASONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="field-label">What happened?</span>
            <textarea
              className="field min-h-24"
              value={detail}
              onChange={(event) => setDetail(event.target.value)}
              placeholder="Optional context for the moderator"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="btn w-full border-forest-dark bg-forest-base px-4 py-2.5 text-sm text-sand-50 shadow-tactile-sm"
          >
            Send report
          </button>
        </form>
      </Dialog>
    </section>
  );
}
