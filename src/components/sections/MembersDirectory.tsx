"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Member } from "@/lib/members";

const field =
  "min-h-12 w-full rounded-md border-[1.5px] border-line-strong bg-white px-4 text-[15px] text-ink placeholder:text-ink-subtle focus:border-maroon-700";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}

export function MembersDirectory({ members }: { members: Member[] }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const [batch, setBatch] = useState("");

  const departments = useMemo(() => [...new Set(members.flatMap((m) => m.department ?? []))].sort(), [members]);
  const batches = useMemo(() => [...new Set(members.flatMap((m) => m.batch ?? []))].sort((a, b) => b - a), [members]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter(
      (m) =>
        (!department || m.department === department) &&
        (!batch || String(m.batch) === batch) &&
        (!q || [m.name, m.role, m.organisation, m.location].some((v) => v?.toLowerCase().includes(q))),
    );
  }, [members, query, department, batch]);

  const filtered = query || department || batch;

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-3 sm:grid-cols-[1fr_200px_160px]">
        <label className="sr-only" htmlFor="member-search">Search members</label>
        <input
          id="member-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, profession or location"
          className={field}
        />
        <label className="sr-only" htmlFor="member-department">Department</label>
        <select id="member-department" value={department} onChange={(e) => setDepartment(e.target.value)} className={field}>
          <option value="">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <label className="sr-only" htmlFor="member-batch">Batch</label>
        <select id="member-batch" value={batch} onChange={(e) => setBatch(e.target.value)} className={field}>
          <option value="">All Batches</option>
          {batches.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
      </form>

      <div className="mt-5 flex items-center justify-between gap-4 text-[14px] text-ink-muted" aria-live="polite">
        <span>Showing {results.length} alumni {results.length === 1 ? "member" : "members"}</span>
        {filtered && (
          <button
            type="button"
            onClick={() => { setQuery(""); setDepartment(""); setBatch(""); }}
            className="min-h-11 cursor-pointer border-0 bg-transparent text-[12px] font-bold uppercase tracking-[0.14em] text-maroon-700 underline-offset-4 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <p className="mt-10 text-ink-muted">
          {members.length === 0
            ? "Member profiles will appear here as alumni register and agree to be listed."
            : "No members match your search. Try fewer filters."}
        </p>
      ) : (
        <ul className="m-0 mt-4 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((m) => (
            <li key={m.id} className="flex items-center gap-4 rounded-lg border border-line bg-white p-5 shadow-card">
              {m.photo ? (
                <Image src={m.photo} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover" />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex size-14 shrink-0 items-center justify-center rounded-full bg-maroon-700 text-[18px] font-black text-white"
                >
                  {initials(m.name)}
                </span>
              )}
              <div className="min-w-0">
                <h3 className="m-0 text-[17px] font-extrabold leading-6">{m.name}</h3>
                {(m.batch || m.department) && (
                  <p className="m-0 text-[13px] font-bold leading-5 text-gold-700">
                    {[m.batch && `Class of ${m.batch}`, m.department].filter(Boolean).join(" · ")}
                  </p>
                )}
                {m.role && <p className="m-0 mt-1.5 text-[14px] leading-[21px] text-ink-muted">{m.role}</p>}
                {m.organisation && <p className="m-0 text-[14px] leading-[21px] text-ink-muted">{m.organisation}</p>}
                {m.location && <p className="m-0 text-[13px] leading-5 text-ink-subtle">{m.location}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
