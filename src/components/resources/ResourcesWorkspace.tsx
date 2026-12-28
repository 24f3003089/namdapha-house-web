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
  TrendingUp,
} from "lucide-react";
import {
  ACADEMIC_RESOURCES,
  IMPORTANT_CONTACTS,
  OFFICIAL_PORTALS,
  WHATSAPP_GROUPS,
  type ResourceCategory,
} from "@/content/site";
import { GradePredictor } from "@/components/hub/GradePredictor";
import { CgpaCalculator } from "@/components/resources/CgpaCalculator";

const FILTER_CHIPS: {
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

type ActiveTool = "cgpa" | "grade" | null;

export function ResourcesWorkspace() {
  const [category, setCategory] = useState<ResourceCategory>("all");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All");
  const [course, setCourse] = useState("All");
  const [year, setYear] = useState("All");
  const [term, setTerm] = useState("All");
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
      if (
        category !== "all" &&
        category !== "contacts" &&
        category !== "whatsapp" &&
        category !== "portals"
      ) {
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

  const resultCount =
    category === "contacts"
      ? filteredContacts.length
      : category === "whatsapp"
        ? filteredGroups.length
        : category === "portals"
          ? filteredPortals.length
          : filteredResources.length;

  const hasActiveFilters =
    category !== "all" ||
    level !== "All" ||
    course !== "All" ||
    year !== "All" ||
    term !== "All" ||
    q.length > 0;

  function clearAll() {
    setCategory("all");
    setLevel("All");
    setCourse("All");
    setYear("All");
    setTerm("All");
    setQuery("");
  }

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    document
      .getElementById("academic-library")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen">
      {/* Dark Banner Header */}
      <section
        aria-labelledby="resources-banner-title"
        className="relative isolate overflow-hidden border-b border-border-dark bg-charcoal py-14 text-ivory sm:py-16"
      >
        <Image
          src="/images/resources-journal-banner.jpg"
          alt="Leather-bound explorer field journal resting on mossy dark wood"
          fill
          priority
          sizes="100vw"
          className="photo-grade object-cover object-left opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(24,15,13,0.58) 0%, rgba(24,15,13,0.86) 45%, rgba(24,15,13,0.96) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <span className="h-[2px] w-8 bg-gold-300" aria-hidden="true" />
            Academic library &amp; tools
          </p>
          <h1
            id="resources-banner-title"
            className="mt-3 font-display text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1.05] text-saffron"
          >
            Student Resources
          </h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ivory/90">
            Search PYQs, lecture notes, official portals, contacts, and student
            calculators — reconciled into one place.
          </p>
        </div>
      </section>

      {/* Warm Ivory Light Workspace (#FFF1D4 background, #251611 text) */}
      <section
        id="academic-library"
        className="surface-ivory scroll-mt-20 py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {/* 1. SEARCH FIRST (Visible label, 48px high, 16px text) */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Search student resources"
            className="card-light flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label htmlFor="resources-search" className="field-label">
                Search PYQs, courses, notes, contacts, or portals
              </label>
              <div className="relative">
                <Search
                  size={17}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-espresso-muted"
                />
                <input
                  id="resources-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try “Python”, “DBMS”, “MLP”, or “support”"
                  className="field pl-10"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary-light shrink-0">
              Search
            </button>
          </form>

          {/* 2. FILTER CHIPS (36px pill inside 44px tap area) */}
          <div
            role="group"
            aria-label="Filter resources by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_CHIPS.map((item) => {
              const active = category === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item.id)}
                  className="chip-hit"
                >
                  <span
                    className={`chip-pill gap-2 ${
                      active
                        ? "border-oxblood bg-oxblood text-ivory"
                        : "bg-ivory-soft text-espresso hover:bg-ivory-deep"
                    }`}
                  >
                    <Icon size={14} aria-hidden="true" />
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3. RESULT COUNT & CLEAR ALL */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-light pb-4">
            <p aria-live="polite" className="text-sm font-semibold text-espresso">
              Showing {resultCount} result{resultCount === 1 ? "" : "s"}
              {category !== "all"
                ? ` in ${FILTER_CHIPS.find((c) => c.id === category)?.label}`
                : ""}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearAll}
                className="btn btn-secondary-light min-h-[40px] px-4 text-sm"
              >
                Clear all
              </button>
            ) : null}
          </div>

          {/* Optional 4 Academic Filter Dropdowns */}
          {category !== "contacts" &&
          category !== "whatsapp" &&
          category !== "portals" ? (
            <div className="card-light grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="filter-level" className="field-label">
                  Level
                </label>
                <select
                  id="filter-level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="field"
                >
                  <option value="All">All levels</option>
                  <option value="Foundation">Foundation</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Degree">Degree</option>
                </select>
              </div>
              <div>
                <label htmlFor="filter-course" className="field-label">
                  Course
                </label>
                <select
                  id="filter-course"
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
              </div>
              <div>
                <label htmlFor="filter-year" className="field-label">
                  Year
                </label>
                <select
                  id="filter-year"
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
              </div>
              <div>
                <label htmlFor="filter-term" className="field-label">
                  Term
                </label>
                <select
                  id="filter-term"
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
              </div>
            </div>
          ) : null}

          {/* 4. RESULTS */}
          {category !== "contacts" &&
          category !== "whatsapp" &&
          category !== "portals" ? (
            filteredResources.length ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredResources.map((res) => (
                  <article
                    key={res.id}
                    className="card-light flex flex-col justify-between"
                  >
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="tag border border-border-light bg-ivory text-espresso">
                          {res.level}
                        </span>
                        <span className="tag border border-border-light bg-white text-espresso-muted">
                          {res.course}
                        </span>
                        <span className="tag border border-border-light bg-white text-espresso-muted">
                          {res.term} {res.year}
                        </span>
                      </div>
                      <h2 className="font-display text-[22px] font-medium leading-snug text-espresso">
                        {res.title}
                      </h2>
                      <p className="mt-2 text-[15px] leading-relaxed text-espresso-muted">
                        {res.summary}
                      </p>
                      <p className="mt-3 font-mono text-xs text-espresso-muted">
                        {res.format} · {res.size} · Updated {res.updated}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-border-light pt-4">
                      {res.href ? (
                        <a
                          href={res.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="btn btn-primary-light"
                        >
                          Open official link
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="btn btn-secondary-light cursor-not-allowed opacity-75">
                          File upload · Coming soon
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="card-light py-12 text-center">
                <p className="text-base font-semibold text-espresso">
                  No matching resources found.
                </p>
                <p className="mt-1 text-sm text-espresso-muted">
                  Try clearing a filter or broadening your search term.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="btn btn-primary-light mt-5"
                >
                  Clear all filters
                </button>
              </div>
            )
          ) : null}

          {category === "contacts" ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {filteredContacts.map((contact) => (
                <article key={contact.email} className="card-light">
                  <h2 className="font-display text-[22px] font-medium text-espresso">
                    {contact.title}
                  </h2>
                  <p className="mt-1.5 text-[15px] text-espresso-muted">
                    {contact.scope}
                  </p>
                  <p className="mt-2 font-mono text-xs text-espresso-muted">
                    {contact.hours}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="btn btn-secondary-light mt-4"
                  >
                    <Mail size={15} aria-hidden="true" />
                    {contact.email}
                  </a>
                </article>
              ))}
            </div>
          ) : null}

          {category === "whatsapp" ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {filteredGroups.map((group) => (
                <article
                  key={group.name}
                  className="card-light flex flex-col justify-between"
                >
                  <div>
                    <span className="tag border border-gold-700/40 bg-gold-100 text-espresso">
                      {group.audience}
                    </span>
                    <h2 className="mt-3 font-display text-[22px] font-medium text-espresso">
                      {group.name}
                    </h2>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-espresso-muted">
                      {group.desc}
                    </p>
                  </div>
                  <a
                    href={group.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-primary-light mt-5 w-fit"
                  >
                    Join WhatsApp
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          ) : null}

          {category === "portals" ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {filteredPortals.map((portal) => (
                <article
                  key={portal.name}
                  className="card-light flex flex-col justify-between"
                >
                  <div>
                    <h2 className="font-display text-[22px] font-medium text-espresso">
                      {portal.name}
                    </h2>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-espresso-muted">
                      {portal.desc}
                    </p>
                  </div>
                  {portal.url.startsWith("/") ? (
                    <Link href={portal.url} className="btn btn-primary-light mt-5 w-fit">
                      Open page
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-primary-light mt-5 w-fit"
                    >
                      Visit site
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : null}

          {/* 5. QUICK TOOLS (CGPA Calculator, Fixed Grade Predictor, Verify) */}
          <div className="border-t border-border-light pt-10">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-medium text-espresso">
              Quick tools
            </h2>
            <p className="mt-1 text-[15px] text-espresso-muted">
              Forum removed until moderation and backend storage are ready.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <button
                type="button"
                onClick={() =>
                  setActiveTool((curr) => (curr === "cgpa" ? null : "cgpa"))
                }
                aria-expanded={activeTool === "cgpa"}
                className={`card-light flex flex-col justify-between text-left transition-colors ${
                  activeTool === "cgpa" ? "border-oxblood bg-oxblood-50" : "hover:border-border-control"
                }`}
              >
                <div>
                  <span className="grid h-10 w-10 place-items-center rounded-[8px] bg-saffron text-espresso">
                    <Calculator size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[22px] font-medium text-espresso">
                    CGPA calculator
                  </h3>
                  <p className="mt-1 text-sm text-espresso-muted">
                    Estimate term GPA using 10-point course credit weights.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-oxblood-700">
                  {activeTool === "cgpa" ? "Hide calculator" : "Open calculator"}
                  <ChevronRight
                    size={15}
                    aria-hidden="true"
                    className={activeTool === "cgpa" ? "rotate-90" : ""}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveTool((curr) => (curr === "grade" ? null : "grade"))
                }
                aria-expanded={activeTool === "grade"}
                className={`card-light flex flex-col justify-between text-left transition-colors ${
                  activeTool === "grade" ? "border-oxblood bg-oxblood-50" : "hover:border-border-control"
                }`}
              >
                <div>
                  <span className="grid h-10 w-10 place-items-center rounded-[8px] bg-espresso text-saffron">
                    <TrendingUp size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[22px] font-medium text-espresso">
                    Grade predictor
                  </h3>
                  <p className="mt-1 text-sm text-espresso-muted">
                    Consistent Formula A / B calculation from GAA and Quiz scores.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-oxblood-700">
                  {activeTool === "grade" ? "Hide predictor" : "Open predictor"}
                  <ChevronRight
                    size={15}
                    aria-hidden="true"
                    className={activeTool === "grade" ? "rotate-90" : ""}
                  />
                </span>
              </button>

              <Link
                href="/verify"
                className="card-light flex flex-col justify-between text-left transition-colors hover:border-border-control"
              >
                <div>
                  <span className="grid h-10 w-10 place-items-center rounded-[8px] bg-oxblood text-ivory">
                    <BadgeCheck size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[22px] font-medium text-espresso">
                    Certificate verifier
                  </h3>
                  <p className="mt-1 text-sm text-espresso-muted">
                    Validate event &amp; council certificate codes against the register.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-oxblood-700">
                  Verify code
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </div>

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
      </section>
    </div>
  );
}
