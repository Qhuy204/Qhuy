"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { divisionLabels, type Division, type Project } from "@/lib/projects";
import ProjectTable from "./ProjectTable";

const filters: { key: "all" | Division; label: string }[] = [
  { key: "all", label: "All" },
  { key: "mobility", label: divisionLabels.mobility },
  { key: "twin", label: divisionLabels.twin },
];

export default function ProjectFilter({ all, basePath = "/cases" }: { all: Project[]; basePath?: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const division = params.get("division") ?? "all";
  const [year, setYear] = useState("all");
  const [query, setQuery] = useState("");

  const tabs = filters.filter((f) => f.key === "all" || all.some((p) => p.division === f.key));
  const years = useMemo(
    () =>
      Array.from(new Set(all.map((p) => p.year).filter((y): y is string => !!y)))
        .sort()
        .reverse(),
    [all],
  );
  const rows = all.filter(
    (p) =>
      (division === "all" || p.division === division) &&
      (year === "all" || p.year === year) &&
      (!query || `${p.client} ${p.title} ${p.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={division === tab.key}
              onClick={() =>
                router.replace(tab.key === "all" ? `${basePath}#list` : `${basePath}?division=${tab.key}#list`, {
                  scroll: false,
                })
              }
              className={`shrink-0 rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${division === tab.key ? "bg-ink text-white" : "bg-surface text-ink-2 hover:bg-line"}`}
            >
              {tab.label}
              <span className="ml-1.5 text-[13px] opacity-60">
                {tab.key === "all" ? all.length : all.filter((p) => p.division === tab.key).length}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="rounded-lg border border-line bg-white px-4 py-2.5 text-[14px] font-medium"
            aria-label="Year"
          >
            <option value="all">All years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client or project"
            className="w-full rounded-lg border border-line px-4 py-2.5 text-[14px] lg:w-64"
            aria-label="Search"
          />
        </div>
      </div>
      <p className="mt-6 text-[14px] text-muted">
        <b className="text-ink">{rows.length}</b> {rows.length === 1 ? "project" : "projects"}
      </p>
      <div className="mt-3">
        {rows.length ? (
          <ProjectTable rows={rows} />
        ) : (
          <p className="border-t-2 border-ink py-16 text-center text-muted">No projects match your filters.</p>
        )}
      </div>
    </>
  );
}
