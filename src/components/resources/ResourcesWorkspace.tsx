"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Calculator,
  ChevronRight,
  FileText,
  Folder,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Search,
  SlidersHorizontal,
  TrendingUp,
  X,
} from "lucide-react";
import {
  ACADEMIC_RESOURCES,
  IMPORTANT_CONTACTS,
  OFFICIAL_PORTALS,
  WHATSAPP_GROUPS,
  type ResourceCategory,
} from "@/content/site";
import { Crest } from "@/components/site/Crest";
import { GradePredictor } from "@/components/hub/GradePredictor";
import { CgpaCalculator } from "@/components/resources/CgpaCalculator";

const SIDEBAR_ITEMS: {
  id: ResourceCategory;
  label: string;
  icon: typeof Folder;
}[] = [
  { id: "all", label: "All resources", icon: Folder },
  { id: "pyqs", label: "PYQs", icon: FileText },
  { id: "notes", label: "Notes & lectures", icon: BookOpen },
  { id: "documents", label: "Documents & forms", icon: FileText },
  { id: "contacts", label: "Important contacts", icon: Phone },
  { id: "whatsapp", label: "WhatsApp groups", icon: MessageCircle },
  { id: "portals", label: "Official portals", icon: Globe },
];

const FEATURED_FOLDERS: {
  category: ResourceCategory;
  title: string;
  description: string;
  count: string;
}[] = [
  {
    category: "pyqs",
    title: "Previous year question papers",
    description: "Quiz 1, Quiz 2, End-Term and OPPE bundles sorted by course and term.",
    count: `${ACADEMIC_RESOURCES.filter((r) => r.category === "pyqs").length} bundles`,
  },
  {
    category: "notes",
    title: "Study notes & lectures",
    description: "Senior-annotated lecture summaries, formula books and revision decks.",
    count: `${ACADEMIC_RESOURCES.filter((r) => r.category === "notes").length} guides`,
  },
  {
    category: "documents",
    title: "Academic documents & forms",
    description: "Student handbooks, grading policy PDFs, project templates and admin forms.",
    count: `${ACADEMIC_RESOURCES.filter((r) => r.category === "documents").length} documents`,
  },
];

type ActiveTool = "cgpa" | "grade" | null;

export function ResourcesWorkspace() {
  const [category, setCategory] = useState<ResourceCategory>("all");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All");
  const [course, setCourse] = useState("All");
  const [year, setYear] = useState("All");
  const [term, setTerm] = useState("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<ActiveTool>(null);

  const filterOptions = useMemo(() => {
    const courses = Array.from(new Set(ACADEMIC_RESOURCES.map((r) => r.course))).sort();
    const years = Array.from(new Set(ACADEMIC_RESOURCES.map((r) => r.year))).sort((a, b) =>
      b.localeCompare(a),
    );
    const terms = Array.from(new Set(ACADEMIC_RESOURCES.map((r) => r.term)));
    return { courses, years, terms };
  }, []);

  const q = query.trim().toLowerCase();

  const filteredResources = useMemo(() => {
    return ACADEMIC_RESOURCES.filter((item) => {
      if (category !== "all" && category !== "contacts" && category !== "whatsapp" && category !== "portals") {
        if (item.category !== category) return false;
      }
      if (level !== "All" && item.level !== level) return false;
      if (course !== "All" && item.course !== course) return false;
      if (year !== "All" && item.year !== year) return false;
      if (term !== "All" && item.term !== term) return false;
      if (q) {
        const hay = `${item.title} ${item.course} ${item.level} ${item.summary} ${item.format}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, level, course, year, term, q]);

  const filteredContacts = useMemo(() => {
    if (!q) return IMPORTANT_CONTACTS;
    return IMPORTANT_CONTACTS.filter((c) =>
      `${c.title} ${c.scope} ${c.email}`.toLowerCase().includes(q),
    );
  }, [q]);

  const filteredGroups = useMemo(() => {
    if (!q) return WHATSAPP_GROUPS;
    return WHATSAPP_GROUPS.filter((g) =>
      `${g.name} ${g.audience} ${g.desc}`.toLowerCase().includes(q),
    );
  }, [q]);

  const filteredPortals = useMemo(() => {
    if (!q) return OFFICIAL_PORTALS;
    return OFFICIAL_PORTALS.filter((p) =>
      `${p.name} ${p.desc}`.toLowerCase().includes(q),
    );
  }, [q]);

  const hasActiveFilters =
    level !== "All" || course !== "All" || year !== "All" || term !== "All" || q.length > 0;

  function clearFilters() {
    setLevel("All");
    setCourse("All");
    setYear("All");
    setTerm("All");
    setQuery("");
  }

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const target = document.getElementById("academic-library");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function selectCategory(id: ResourceCategory) {
    setCategory(id);
    setDrawerOpen(false);
  }

  return (
    <div className="min-h-screen">
      {/* ==============================================================
          DARK ATMOSPHERIC BANNER HEADER (#180F0D Volcanic Charcoal)
      ============================================================== */}
      <section
        aria-labelledby="resources-banner-title"
        className="relative isolate overflow-hidden border-b border-oxblood bg-charcoal py-16 text-ivory sm:py-20 lg:py-24"
      >
        {/* Leather-bound explorer's field journal backdrop */}
        <Image
          src="/images/resources-journal-banner.jpg"
          alt="Leather-bound explorer's field journal resting on mossy dark wood with brass compass and warm golden rim lighting"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-left brightness-[0.82] contrast-[1.05]"
        />

        {/* Deep Volcanic Charcoal gradient favoring crisp right/center typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(24,15,13,0.45) 0%, rgba(24,15,13,0.78) 42%, rgba(24,15,13,0.94) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Subtle Stamped Purple House Crest Accent */}
            <div className="hidden items-center gap-4 lg:flex">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-saffron/30 bg-charcoal/70 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md">
                <Crest size={52} halo title="Namdapha House Purple Emblem" />
              </div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ivory/75">
                <p className="text-saffron font-semibold">Field Archive</p>
                <p className="mt-0.5">IITM BS Degree</p>
                <p className="mt-0.5 text-ivory/50">Updated Oct 2026</p>
              </div>
            </div>

            {/* Bold Uppercase Title & Live Search Bar */}
            <div className="w-full max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
                Namdapha Academic Commons
              </p>
              <h1
                id="resources-banner-title"
                className="text-gold-emboss mt-2 font-display text-4xl font-bold uppercase tracking-[0.1em] sm:text-5xl lg:text-[3.5rem]"
              >
                STUDENT RESOURCES
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                Every verified PYQ bundle, senior lecture note, academic form,
                chapter contact, and calculator — indexed for fast 2 AM revision.
              </p>

              {/* Prominent Live Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                aria-label="Search student resources"
                className="mt-6 flex flex-col gap-2.5 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso/60"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search PYQs, courses, contacts..."
                    aria-label="Search PYQs, courses, contacts"
                    className="w-full rounded-full border border-saffron/45 bg-[#fff8e8] py-3.5 pl-11 pr-4 text-sm font-medium text-espresso shadow-[0_10px_30px_rgba(0,0,0,0.4)] placeholder:text-[#785c4e] focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/45"
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-ember shrink-0 px-7 py-3.5 text-sm uppercase tracking-[0.08em]"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          LIGHT WARM IVORY WORKSPACE (#FFF1D4 background, #251611 text)
      ============================================================== */}
      <section
        id="academic-library"
        className="surface-ivory min-h-[60vh] scroll-mt-20 py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mobile Collapsible Sidebar Trigger */}
          <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9af83] bg-[#fffaf0] px-4 py-2 text-xs font-bold text-espresso shadow-sm"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              Browse: {SIDEBAR_ITEMS.find((i) => i.id === category)?.label}
            </button>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="font-mono text-[11px] font-bold text-[#a63014] underline underline-offset-4"
              >
                Clear filters
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[248px_minmax(0,1fr)]">
            {/* LEFT SIDEBAR: Browse */}
            <aside
              aria-label="Browse resource categories"
              className={`${drawerOpen ? "block" : "hidden"} lg:block`}
            >
              <div className="sticky top-24 rounded-3xl border border-[#dec8a0] bg-[#fff9ec] p-4 shadow-[0_10px_26px_-18px_rgba(37,22,17,0.22)]">
                <div className="mb-3 flex items-center justify-between px-2">
                  <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#661f19]">
                    Browse
                  </h2>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close browse menu"
                    className="rounded-lg p-1 text-espresso-muted lg:hidden"
                  >
                    <X size={16} />
                  </button>
                </div>

                <nav>
                  <ul className="space-y-1">
                    {SIDEBAR_ITEMS.map((item) => {
                      const active = category === item.id;
                      const Icon = item.icon;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => selectCategory(item.id)}
                            aria-current={active ? "true" : undefined}
                            className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                              active
                                ? "bg-[#c93e10] text-[#fff8e8] shadow-[0_6px_16px_-6px_rgba(201,62,16,0.6)]"
                                : "text-espresso hover:bg-[#f6e4bf]"
                            }`}
                          >
                            <Icon
                              size={16}
                              aria-hidden="true"
                              className={active ? "text-[#ffd890]" : "text-[#9f2d1b]"}
                            />
                            <span>{item.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mt-5 rounded-2xl border border-[#e3cfa8] bg-[#f8e7c5]/70 p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#661f19]">
                    Need help?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                    Missing a term paper or notes pack? Ping the Academic Desk on
                    WhatsApp or email.
                  </p>
                  <button
                    type="button"
                    onClick={() => selectCategory("contacts")}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#9f2d1b] hover:underline"
                  >
                    View contacts
                    <ArrowRight size={12} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN PANEL: Academic Library */}
            <div className="min-w-0 space-y-10">
              {/* Header + 4 Clean Filter Dropdowns */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#9f2d1b]">
                      Academic library
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold tracking-wide text-espresso sm:text-3xl">
                      {SIDEBAR_ITEMS.find((i) => i.id === category)?.label}
                    </h2>
                  </div>
                  {hasActiveFilters ? (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="rounded-full border border-[#c9af83] bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#9f2d1b] transition-colors hover:bg-[#fde8de]"
                    >
                      Clear filters
                    </button>
                  ) : null}
                </div>

                {/* 4 Clean Filter Dropdowns (shown for document/resource views) */}
                {category !== "contacts" &&
                category !== "whatsapp" &&
                category !== "portals" ? (
                  <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#dec8a0] bg-[#fff9ec] p-4 sm:grid-cols-4">
                    <label className="block">
                      <span className="field-label">Level</span>
                      <select
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="field"
                      >
                        <option value="All">All levels</option>
                        <option value="Foundation">Foundation</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Degree">Degree</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="field-label">Course</span>
                      <select
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="field"
                      >
                        <option value="All">All courses</option>
                        {filterOptions.courses.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="field-label">Year</span>
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="field"
                      >
                        <option value="All">All years</option>
                        {filterOptions.years.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="field-label">Term</span>
                      <select
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                        className="field"
                      >
                        <option value="All">All terms</option>
                        {filterOptions.terms.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                ) : null}
              </div>

              {/* Structured Folder Rows (Default All View with No Active Search) */}
              {category === "all" && !hasActiveFilters ? (
                <div className="overflow-hidden rounded-3xl border border-[#dec8a0] bg-[#fffaf0] shadow-[0_12px_28px_-18px_rgba(37,22,17,0.2)]">
                  <ul className="divide-y divide-[#ebd7b1]">
                    {FEATURED_FOLDERS.map((folder) => (
                      <li key={folder.category}>
                        <button
                          type="button"
                          onClick={() => selectCategory(folder.category)}
                          className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#f9e9c7]/75 sm:px-7"
                        >
                          <div className="flex min-w-0 items-center gap-4">
                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#e2b453] bg-[#ffb537]/25 text-[#9c5a00]">
                              <Folder
                                size={22}
                                aria-hidden="true"
                                className="fill-[#ffb537]/70 text-[#8a4c00]"
                              />
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-base font-bold text-espresso transition-colors group-hover:text-[#9f2d1b]">
                                {folder.title}
                              </h3>
                              <p className="mt-0.5 text-sm text-espresso-muted">
                                {folder.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-3">
                            <span className="hidden rounded-full border border-[#dec8a0] bg-ivory px-3 py-1 font-mono text-[10.5px] font-semibold text-espresso-muted sm:inline-block">
                              {folder.count}
                            </span>
                            <span className="inline-flex items-center gap-1 text-sm font-bold text-[#9f2d1b]">
                              Browse
                              <ArrowRight
                                size={15}
                                aria-hidden="true"
                                className="transition-transform group-hover:translate-x-1"
                              />
                            </span>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Filtered Academic Resource List */}
              {category !== "contacts" &&
              category !== "whatsapp" &&
              category !== "portals" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-espresso-muted">
                      Showing {filteredResources.length} resource
                      {filteredResources.length === 1 ? "" : "s"}
                    </h3>
                  </div>

                  {filteredResources.length ? (
                    <div className="overflow-hidden rounded-3xl border border-[#dec8a0] bg-[#fffaf0]">
                      <ul className="divide-y divide-[#ebd7b1]">
                        {filteredResources.map((res) => (
                          <li
                            key={res.id}
                            className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[#fff3d8] sm:flex-row sm:items-center sm:px-6"
                          >
                            <div className="flex min-w-0 items-start gap-3.5">
                              <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#e2b453] bg-[#ffb537]/25">
                                <Folder
                                  size={18}
                                  aria-hidden="true"
                                  className="fill-[#ffb537]/70 text-[#8a4c00]"
                                />
                              </span>
                              <div className="min-w-0">
                                <h4 className="text-sm font-bold text-espresso sm:text-base">
                                  {res.title}
                                </h4>
                                <p className="mt-0.5 text-xs leading-relaxed text-espresso-muted sm:text-sm">
                                  {res.summary}
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                                  <span className="rounded-md bg-[#f3dfba] px-2 py-0.5 font-semibold text-espresso">
                                    {res.level}
                                  </span>
                                  <span className="rounded-md border border-[#e3cfa8] bg-white px-2 py-0.5 text-espresso-muted">
                                    {res.course}
                                  </span>
                                  <span className="rounded-md border border-[#e3cfa8] bg-white px-2 py-0.5 text-espresso-muted">
                                    {res.term} {res.year}
                                  </span>
                                  <span className="rounded-md border border-[#e3cfa8] bg-white px-2 py-0.5 text-espresso-muted">
                                    {res.format} · {res.size}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <a
                              href={res.href}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#c9af83] bg-white px-4 py-2 text-xs font-bold text-[#9f2d1b] transition-colors hover:border-[#9f2d1b] hover:bg-[#9f2d1b] hover:text-ivory"
                            >
                              Open
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="rounded-3xl border border-dashed border-[#c9af83] bg-[#fffaf0] p-10 text-center">
                      <p className="text-sm font-semibold text-espresso">
                        No matching resources found.
                      </p>
                      <p className="mt-1 text-xs text-espresso-muted">
                        Try clearing a filter or searching with another course name.
                      </p>
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="mt-4 rounded-full bg-espresso px-5 py-2 text-xs font-bold text-ivory"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>
              ) : null}

              {/* Important Contacts View */}
              {category === "contacts" ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {filteredContacts.map((contact) => (
                    <article
                      key={contact.email}
                      className="rounded-2xl border border-[#dec8a0] bg-[#fffaf0] p-5 shadow-sm"
                    >
                      <h3 className="text-base font-bold text-espresso">
                        {contact.title}
                      </h3>
                      <p className="mt-1 text-sm text-espresso-muted">
                        {contact.scope}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-espresso-muted">
                        {contact.hours}
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#c9af83] bg-ivory px-3.5 py-1.5 font-mono text-xs font-semibold text-[#9f2d1b] hover:bg-[#f6e4bf]"
                      >
                        <Mail size={13} aria-hidden="true" />
                        {contact.email}
                      </a>
                    </article>
                  ))}
                </div>
              ) : null}

              {/* WhatsApp Groups View */}
              {category === "whatsapp" ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {filteredGroups.map((group) => (
                    <article
                      key={group.name}
                      className="flex flex-col justify-between rounded-2xl border border-[#dec8a0] bg-[#fffaf0] p-5 shadow-sm"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffb537]/28 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#661f19]">
                          <MessageCircle size={11} aria-hidden="true" />
                          {group.audience}
                        </span>
                        <h3 className="mt-3 text-base font-bold text-espresso">
                          {group.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-espresso-muted">
                          {group.desc}
                        </p>
                      </div>
                      <a
                        href={group.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-xs font-bold text-ivory hover:bg-oxblood"
                      >
                        Join group
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </article>
                  ))}
                </div>
              ) : null}

              {/* Official Portals View */}
              {category === "portals" ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {filteredPortals.map((portal) => (
                    <article
                      key={portal.name}
                      className="flex flex-col justify-between rounded-2xl border border-[#dec8a0] bg-[#fffaf0] p-5 shadow-sm"
                    >
                      <div>
                        <h3 className="text-base font-bold text-espresso">
                          {portal.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-espresso-muted">
                          {portal.desc}
                        </p>
                      </div>
                      {portal.url.startsWith("/") ? (
                        <Link
                          href={portal.url}
                          className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-[#9f2d1b] hover:underline"
                        >
                          Open portal
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={portal.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-[#9f2d1b] hover:underline"
                        >
                          Visit site
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              ) : null}

              {/* QUICK TOOLS SECTION */}
              <div className="border-t border-[#dec8a0] pt-10">
                <div className="mb-5">
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#9f2d1b]">
                    Quick tools
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold tracking-wide text-espresso">
                    Student utilities
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {/* CGPA Calculator Card */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTool((curr) => (curr === "cgpa" ? null : "cgpa"))
                    }
                    className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                      activeTool === "cgpa"
                        ? "border-[#c93e10] bg-[#fff4e0] ring-2 ring-[#c93e10]/20"
                        : "border-[#dec8a0] bg-[#fffaf0] hover:border-[#c93e10]"
                    }`}
                  >
                    <div>
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-ember to-saffron text-espresso shadow-sm">
                        <Calculator size={18} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-espresso">
                        CGPA Calculator
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                        Compute term GPA and cumulative score with 10-point course weights.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#9f2d1b]">
                      {activeTool === "cgpa" ? "Hide tool" : "Open calculator"}
                      <ChevronRight
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform ${
                          activeTool === "cgpa" ? "rotate-90" : "group-hover:translate-x-0.5"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Grade Predictor Card */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTool((curr) => (curr === "grade" ? null : "grade"))
                    }
                    className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                      activeTool === "grade"
                        ? "border-[#c93e10] bg-[#fff4e0] ring-2 ring-[#c93e10]/20"
                        : "border-[#dec8a0] bg-[#fffaf0] hover:border-[#c93e10]"
                    }`}
                  >
                    <div>
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-espresso text-saffron shadow-sm">
                        <TrendingUp size={18} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-espresso">
                        Grade Predictor
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                        Work out your required end-term score from GAA, Quiz 1 and Quiz 2.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#9f2d1b]">
                      {activeTool === "grade" ? "Hide tool" : "Open predictor"}
                      <ChevronRight
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform ${
                          activeTool === "grade" ? "rotate-90" : "group-hover:translate-x-0.5"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Certificate Verifier Card */}
                  <Link
                    href="/verify"
                    className="group flex flex-col justify-between rounded-2xl border border-[#dec8a0] bg-[#fffaf0] p-5 text-left transition-all hover:border-[#c93e10]"
                  >
                    <div>
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#c9af83] bg-ivory text-[#661f19]">
                        <BadgeCheck size={18} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-espresso">
                        Certificate Verifier
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                        Check authenticity of Namdapha competition &amp; council certificates.
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#9f2d1b]">
                      Verify code
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>

                {/* Expanded Quick Tool Workspace */}
                {activeTool === "cgpa" ? (
                  <div className="mt-6">
                    <CgpaCalculator />
                  </div>
                ) : null}

                {activeTool === "grade" ? (
                  <div className="mt-6">
                    <GradePredictor />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
