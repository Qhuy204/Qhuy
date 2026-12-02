"use client";

import { useMemo, useSyncExternalStore } from "react";
import { documentGroups, type DocOwner } from "@/lib/gov";

const STORAGE_KEY = "atlas-funding-2027-docs";
const ownerLabels: Record<DocOwner, string> = {
  company: "From your city",
  atlas: "Prepared by Atlas",
  both: "Written with Atlas",
};

let snapshot: string | null = null;
const listeners = new Set<() => void>();

function read() {
  if (snapshot !== null) return snapshot;
  try {
    snapshot = window.localStorage.getItem(STORAGE_KEY) ?? "{}";
  } catch {
    snapshot = "{}";
  }
  return snapshot;
}

function write(value: string) {
  snapshot = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export default function DocChecklist() {
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  const done = useMemo<Record<string, boolean>>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }, [raw]);
  const required = documentGroups[0].docs;
  const count = required.filter((d) => done[d.id]).length;

  return (
    <div className="p-3 md:p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] text-muted">Documents valid as of the deadline (Jan 6, 2027)</p>
        <p className="text-[13px] font-semibold text-ink-2">
          Required <b className="tabular-nums text-brand">{count}</b> / {required.length}
        </p>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface">
        <div
          className="h-full rounded-full bg-brand transition-[width]"
          style={{ width: `${(count / required.length) * 100}%` }}
        />
      </div>
      {documentGroups.map((group) => (
        <div key={group.title} className="mt-5">
          <p className="text-[13px] font-bold text-muted">{group.title}</p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {group.docs.map((doc) => (
              <li key={doc.id}>
                <label className="flex cursor-pointer items-start gap-3 py-3">
                  <input
                    type="checkbox"
                    checked={!!done[doc.id]}
                    onChange={() => write(JSON.stringify({ ...done, [doc.id]: !done[doc.id] }))}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#0891b2]"
                  />
                  <span className="flex-1">
                    <span
                      className={`block text-[14.5px] font-semibold ${done[doc.id] ? "text-subtle line-through" : "text-ink"}`}
                    >
                      {doc.name}
                    </span>
                    {doc.note && <span className="mt-0.5 block text-[13px] leading-snug text-muted">{doc.note}</span>}
                  </span>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-[11.5px] font-bold ${doc.who === "company" ? "bg-surface text-muted" : "bg-brand-soft text-brand"}`}
                  >
                    {ownerLabels[doc.who]}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
