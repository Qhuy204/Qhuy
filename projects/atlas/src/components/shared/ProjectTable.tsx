import Link from "next/link";
import { divisionLabels, sortByYear, type Project } from "@/lib/projects";

const rowClass = "grid gap-2 border-b border-line py-6 md:grid-cols-[90px_220px_1fr_170px] md:gap-6";

function RowContent({ row }: { row: Project }) {
  return (
    <>
      <span className="text-[15px] font-bold text-brand md:text-[16px]">{row.year ?? "—"}</span>
      <span className="text-[15px] font-semibold text-ink-2">{row.client}</span>
      <span>
        <span className="block text-[16px] font-bold leading-snug tracking-[-0.02em]">{row.title}</span>
        <span className="mt-2 flex flex-wrap gap-1.5">
          {row.tags.map((tag) => (
            <span key={tag} className="rounded bg-surface px-2 py-0.5 text-[12px] font-medium text-muted">
              #{tag}
            </span>
          ))}
        </span>
      </span>
      <span className="text-[14px] font-semibold text-ink-2">{divisionLabels[row.division]}</span>
    </>
  );
}

export default function ProjectTable({ rows }: { rows: Project[] }) {
  return (
    <div className="border-t-2 border-ink">
      <div className="hidden grid-cols-[90px_220px_1fr_170px] gap-6 border-b border-line py-4 text-[14px] font-bold text-muted md:grid">
        <span>Year</span>
        <span>Client</span>
        <span>Project</span>
        <span>Field</span>
      </div>
      <ul>
        {sortByYear(rows).map((row) => (
          <li key={row.client + row.title}>
            {row.href ? (
              <Link href={row.href} className={`${rowClass} transition-colors hover:bg-surface-2`}>
                <RowContent row={row} />
              </Link>
            ) : (
              <div className={rowClass}>
                <RowContent row={row} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
