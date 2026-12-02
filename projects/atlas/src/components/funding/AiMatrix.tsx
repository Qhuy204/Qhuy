"use client";

import { useState } from "react";
import { aiFunctions, atlasCells, processes } from "@/lib/gov";

export default function AiMatrix() {
  const [selected, setSelected] = useState("D3");
  const col = processes.findIndex((p) => p.code === selected[0]);
  const row = aiFunctions.find((f) => String(f.no) === selected.slice(1));
  const note = atlasCells[selected];

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
      <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <table className="w-full min-w-[860px] border-separate border-spacing-1.5 text-[13.5px]">
          <caption className="sr-only">AI Pilot use cases by capability · department</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[84px] p-2 text-left text-[12px] font-semibold text-subtle">
                Capability \ Department
              </th>
              {processes.map((p) => (
                <th
                  key={p.code}
                  scope="col"
                  className="rounded-xl bg-white p-3 text-left align-bottom text-[13px] font-bold text-ink"
                >
                  <span className="text-brand">{p.code}.</span> {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {aiFunctions.map((fn) => (
              <tr key={fn.no}>
                <th scope="row" className="rounded-xl bg-white p-3 text-left text-[13px] font-bold text-ink">
                  <span className="text-brand">{fn.no}.</span> {fn.name}
                </th>
                {fn.cells.map((cell, ci) => {
                  const id = `${processes[ci].code}${fn.no}`;
                  const active = selected === id;
                  const focus = id in atlasCells;
                  return (
                    <td key={id} className="p-0">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelected(id)}
                        className={`relative flex h-full min-h-[64px] w-full flex-col justify-between rounded-xl p-3 text-left leading-snug transition-colors ${active ? "bg-brand text-white" : focus ? "bg-brand-soft text-ink hover:bg-[#cdf3fa]" : "bg-white text-ink-2 hover:bg-surface-2"}`}
                      >
                        <span className={`text-[11px] font-bold ${active ? "text-white/70" : "text-subtle"}`}>
                          {id}
                        </span>
                        <span className="mt-1 font-semibold">{cell}</span>
                        {focus && !active && (
                          <span
                            aria-label="Atlas focus"
                            className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-brand"
                          />
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="rounded-[24px] bg-white p-6 md:p-7">
        <p className="text-[13px] font-bold text-muted">Selected cell</p>
        <p className="mt-2 text-[34px] font-bold leading-none tracking-[-0.04em] text-brand">{selected}</p>
        <p className="mt-3 text-[15px] font-semibold text-ink-2">
          {processes[col]?.name} × {row?.name}
        </p>
        <p className="mt-1 text-[19px] font-bold tracking-[-0.02em]">{row?.cells[col]}</p>
        {note ? (
          <p className="mt-5 rounded-2xl bg-brand-soft p-4 text-[14px] leading-relaxed text-ink">
            <b className="text-brand">Atlas focus area</b>
            <br />
            {note}
          </p>
        ) : (
          <p className="mt-5 rounded-2xl bg-surface p-4 text-[14px] leading-relaxed text-ink-2">
            This is an example use case from the notice. In the consultation we’ll check together whether it fits your
            department and whether the data exists to support it.
          </p>
        )}
        <ul className="mt-5 space-y-2 text-[13px] leading-relaxed text-muted">
          <li>
            · The use case selected in the application must match the AI capability and department in your plan; this is
            checked during review.
          </li>
          <li>· A use case funded once cannot be funded again the following year ($2M limit per use case).</li>
        </ul>
      </aside>
    </div>
  );
}
