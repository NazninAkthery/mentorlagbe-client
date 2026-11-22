"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { TuitionCard } from "@/components/tuition-card";
import { apiUrl } from "@/lib/api-client";
import type { Tuition } from "@/lib/data";

type BrowseResult = { items: Tuition[]; total: number; pages: number };
const classes = ["Class 4-5", "Class 6-8", "Class 7-8", "Class 9-10", "Class 11-12", "HSC", "University", "Adult learner"];
const subjects = ["Accounting", "Bangla", "Biology", "Chemistry", "Economics", "English", "General Studies", "IELTS", "Mathematics", "Physics", "Programming"];

export function BrowseExplorer({
  initialTuitions,
  demoMode,
}: {
  initialTuitions: Tuition[];
  demoMode: boolean;
}) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState(searchParams.get("subject") ?? "");
  const [classLevel, setClassLevel] = useState("");
  const [mode, setMode] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<BrowseResult>({
    items: initialTuitions,
    total: initialTuitions.length,
    pages: 1,
  });
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const limit = 9;

  const sampleResults = useMemo(() => {
    const filtered = initialTuitions.filter((tuition) =>
      (!query || `${tuition.title} ${tuition.subject}`.toLowerCase().includes(query.toLowerCase())) &&
      (!subject || tuition.subject === subject) &&
      (!classLevel || tuition.classLevel === classLevel) &&
      (!mode || tuition.mode === mode),
    );
    return {
      total: filtered.length,
      pages: Math.max(1, Math.ceil(filtered.length / limit)),
      items: filtered.slice((page - 1) * limit, page * limit),
    };
  }, [classLevel, initialTuitions, mode, page, query, subject]);

  useEffect(() => {
    if (demoMode) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setLoadError(false);
      try {
        const params = new URLSearchParams({ page: String(page), limit: String(limit) });
        if (query.trim()) params.set("search", query.trim());
        if (subject) params.set("subject", subject);
        if (classLevel) params.set("classLevel", classLevel);
        if (mode) params.set("mode", mode);
        const response = await fetch(`${apiUrl}/api/tuitions?${params}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Could not load matching tuitions.");
        const result = (await response.json()) as BrowseResult;
        setData(result);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError(true);
        toast.error(error instanceof Error ? error.message : "Could not load matching tuitions.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 180);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [classLevel, demoMode, mode, page, query, sampleResults, subject]);
  const visibleData = demoMode ? sampleResults : data;
  const firstPageNumber = Math.max(1, Math.min(page - 2, visibleData.pages - 4));
  const pageNumbers = Array.from(
    { length: Math.min(5, visibleData.pages) },
    (_, index) => firstPageNumber + index,
  );

  function updateFilter(update: () => void) {
    update();
    setPage(1);
  }

  return (
    <>
      <div className="browse-toolbar">
        <label className="input-wrap">
          <Search size={16} />
          <input className="field" onChange={(event) => updateFilter(() => setQuery(event.target.value))} placeholder="Search title or subject" value={query} />
        </label>
        <select aria-label="Filter by subject" className="select-field" onChange={(event) => updateFilter(() => setSubject(event.target.value))} value={subject}>
          <option value="">All subjects</option>
          {subjects.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select aria-label="Filter by class level" className="select-field" onChange={(event) => updateFilter(() => setClassLevel(event.target.value))} value={classLevel}>
          <option value="">All levels</option>
          {classes.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select aria-label="Filter by lesson format" className="select-field" onChange={(event) => updateFilter(() => setMode(event.target.value))} value={mode}>
          <option value="">Any format</option>
          <option value="Online">Online</option>
          <option value="Offline">In person</option>
        </select>
      </div>
      <div className="results-line">
        <span>{loading ? "Finding a good match…" : `${visibleData.total} ${visibleData.total === 1 ? "opportunity" : "opportunities"} to explore`}</span>
        <span className="demo-note">{demoMode ? <><Sparkles size={14} /> Sample preview</> : "Reviewed and active listings"}</span>
      </div>
      {loadError ? (
        <div className="empty-state"><h2>Listings couldn’t load</h2><p>Check your connection and try again.</p></div>
      ) : loading ? (
        <div className="tuition-grid browse-grid" aria-label="Loading tuitions"><div className="skeleton" /><div className="skeleton" /><div className="skeleton" /></div>
      ) : visibleData.items.length ? (
        <>
          <div className="tuition-grid browse-grid">{visibleData.items.map((tuition) => <TuitionCard key={tuition._id} tuition={tuition} />)}</div>
          {visibleData.pages > 1 && <div className="center-action pagination-controls">
            <button className="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)} type="button">Previous</button>
            <div className="page-numbers">{pageNumbers.map((pageNumber) => <button aria-current={pageNumber === page ? "page" : undefined} aria-label={`Go to page ${pageNumber}`} className={`page-number${pageNumber === page ? " active" : ""}`} key={pageNumber} onClick={() => setPage(pageNumber)} type="button">{pageNumber}</button>)}</div>
            <span className="page-count">of {visibleData.pages}</span>
            <button className="button" disabled={page >= visibleData.pages} onClick={() => setPage((current) => current + 1)} type="button">Next</button>
          </div>}
        </>
      ) : (
        <div className="empty-state"><h2>No matches just yet</h2><p>Try a different subject or clear a filter to see more opportunities.</p></div>
      )}
    </>
  );
}
