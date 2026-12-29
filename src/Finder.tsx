import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { CalendarDays, Camera, Clock, FolderOpen, Search, Shapes, X } from "lucide-react";
import * as api from "./lib/workbench";
import { DECISION_COLOR, DECISION_LABEL, MONTHS, Preview, tagColor, when } from "./parts";

type Patch = Partial<api.Browse>;
/** One thing the files can be narrowed down by. */
type Way = { key: string; group: string; label: string; note: string; icon: ReactNode; patch: Patch };
const RECENT = "shelf-recent-searches";
const KINDS: Record<string, string> = { image: "Photos", video: "Videos", file: "Files" };
const LONG_MONTHS = "January February March April May June July August September October November December".split(" ");

export function takenLabel(taken: string) {
  const [y, m] = taken.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}
function recentSearches(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT) || "[]");
    return Array.isArray(list) ? list.filter((x) => typeof x === "string").slice(0, 5) : [];
  } catch {
    return [];
  }
}
/** The part of a name that was typed, in bold. */
function Marked({ text, words }: { text: string; words: string[] }) {
  const word = words.find((w) => text.toLowerCase().includes(w));
  if (!word) return <>{text}</>;
  const i = text.toLowerCase().indexOf(word);
  return (
    <>
      {text.slice(0, i)}
      <b>{text.slice(i, i + word.length)}</b>
      {text.slice(i + word.length)}
    </>
  );
}

/**
 * The search field and the panel under it. Typing shows matching photos at once, together with
 * folders, tags, cameras and dates that can be added as filters.
 */
export function Finder({
  filter,
  overview,
  tags,
  years,
  cameras,
  onChange,
  onOpen,
}: {
  filter: api.Browse;
  overview?: api.Overview;
  tags: { name: string; count: number }[];
  years: { year: number; count: number }[];
  cameras: { key: string; name: string; count: number }[];
  onChange: (patch: Patch) => void;
  onOpen: (id: number, q: string) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(filter.q);
  const [at, setAt] = useState(-1);
  const [recent, setRecent] = useState(recentSearches);
  useEffect(() => setText(filter.q), [filter.q]);

  const typed = useDeferredValue(text.trim());
  const words = typed.toLowerCase().split(/\s+/).filter(Boolean);
  const found = useQuery({
    queryKey: ["work-page", "finder", typed, { ...filter, q: "", offset: 0 }],
    queryFn: () => api.browse({ ...filter, q: typed, print: false, offset: 0 }),
    enabled: open && typed.length > 0,
    placeholderData: keepPreviousData,
  });
  const photos = typed ? (found.data?.items ?? []).slice(0, 10) : [];

  const ways = useMemo(() => {
    const last = (p: string) => p.split("/").filter(Boolean).pop() || p;
    const list: Way[] = [];
    const add = (group: string, label: string, note: string | number, icon: ReactNode, patch: Patch) =>
      list.push({ key: group + JSON.stringify(patch), group, label, note: typeof note === "number" ? note.toLocaleString() : note, icon, patch });
    const roots = new Set(overview?.sources.map((s) => s.root));
    for (const f of [...(overview?.folders ?? [])].sort((a, b) => b.count - a.count))
      if (!roots.has(f.path)) add("Folders", last(f.path), f.count, <FolderOpen size={15} />, { folder: f.path });
    for (const t of tags) add("Tags", t.name, t.count, <i style={{ background: tagColor(t.name) }} />, { tag: t.name });
    for (const c of cameras) add("Taken with", c.name, c.count, <Camera size={15} />, { camera: c.key });
    for (const y of years) add("Taken in", String(y.year), y.count, <CalendarDays size={15} />, { taken: String(y.year) });
    if (words.length) {
      for (const [k, label] of Object.entries(KINDS)) add("Type", label, "", <Shapes size={15} />, { kind: k });
      for (const [d, label] of Object.entries(DECISION_LABEL)) add("Decision", label, "", <i style={{ background: DECISION_COLOR[d] }} />, { decision: d });
      // "sep", "september 2025": a month needs a year, so offer the ones there are.
      const month = LONG_MONTHS.findIndex((m) => words.some((w) => w.length > 2 && m.toLowerCase().startsWith(w)));
      const year = words.find((w) => /^\d{4}$/.test(w));
      if (month >= 0)
        for (const y of years.filter((y) => !year || String(y.year) === year))
          add("Taken in", `${LONG_MONTHS[month]} ${y.year}`, "", <CalendarDays size={15} />, { taken: `${y.year}-${String(month + 1).padStart(2, "0")}` });
    }
    const on = (p: Patch) => Object.entries(p).every(([k, v]) => filter[k as keyof api.Browse] === v);
    // Dates already answer the month that was typed, so only the year is left to compare.
    const fits = (w: Way) =>
      words.every((x) => w.label.toLowerCase().includes(x) || (w.patch.taken?.length === 7 && LONG_MONTHS[Number(w.patch.taken.slice(5)) - 1].toLowerCase().startsWith(x)));
    const matching = list.filter((w) => !on(w.patch) && (words.length === 0 || fits(w)));
    const most = words.length ? 3 : 4;
    return matching.filter((w) => matching.filter((x) => x.group === w.group).indexOf(w) < most);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overview, tags, cameras, years, typed, filter]);
  const groups = [...new Set(ways.map((w) => w.group))];

  type Option = { id: string; run: () => void };
  const options: Option[] = [
    ...(typed ? [] : recent.map((r) => ({ id: `r-${r}`, run: () => search(r) }))),
    ...ways.map((w) => ({ id: w.key, run: () => narrow(w) })),
    ...photos.map((p) => ({ id: `p-${p.id}`, run: () => look(p.id) })),
  ];
  const index = (id: string) => options.findIndex((o) => o.id === id);
  const row = (id: string) => {
    const i = index(id);
    return { id: `finder-${i}`, role: "option", "aria-selected": i === at, className: i === at ? "at" : "", onPointerMove: () => setAt(i), onClick: () => options[i]?.run() };
  };

  function remember(q: string) {
    if (!q) return;
    const list = [q, ...recent.filter((r) => r.toLowerCase() !== q.toLowerCase())].slice(0, 5);
    setRecent(list);
    try {
      localStorage.setItem(RECENT, JSON.stringify(list));
    } catch {
      /* private window */
    }
  }
  function close() {
    setOpen(false);
    setAt(-1);
    input.current?.blur();
  }
  function search(q: string) {
    remember(q);
    setText(q);
    onChange({ q });
    close();
  }
  function narrow(w: Way) {
    onChange({ ...w.patch, q: "" });
    setText("");
    setAt(-1);
    input.current?.focus();
  }
  function look(id: number) {
    remember(typed);
    onOpen(id, typed);
    close();
  }

  const chips: { key: string; label: string; icon: ReactNode; clear: Patch }[] = [];
  if (filter.folder) chips.push({ key: "folder", label: filter.folder.split("/").pop() || filter.folder, icon: <FolderOpen size={12} />, clear: { folder: "" } });
  if (filter.tag) chips.push({ key: "tag", label: filter.tag, icon: <i style={{ background: tagColor(filter.tag) }} />, clear: { tag: "" } });
  if (filter.camera) chips.push({ key: "camera", label: cameras.find((c) => c.key === filter.camera)?.name ?? "Not recorded", icon: <Camera size={12} />, clear: { camera: "" } });
  if (filter.taken) chips.push({ key: "taken", label: takenLabel(filter.taken), icon: <CalendarDays size={12} />, clear: { taken: "" } });

  useEffect(() => {
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
        input.current?.select();
      }
    };
    document.addEventListener("pointerdown", away);
    window.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (at >= 0) document.getElementById(`finder-${at}`)?.scrollIntoView({ block: "nearest" });
  }, [at]);

  return (
    <div className={`fd ${open ? "open" : ""}`} ref={root}>
      <div className="fd-field" onPointerDown={(e) => { if (e.target !== input.current && !(e.target as HTMLElement).closest("button")) { e.preventDefault(); input.current?.focus(); } }}>
        <Search size={17} />
        {chips.map((c) => (
          <button key={c.key} className="fd-chip" title={`Remove ${c.label}`} aria-label={`Remove filter ${c.label}`} onClick={() => onChange(c.clear)}>
            {c.icon}
            <span>{c.label}</span>
            <X size={12} />
          </button>
        ))}
        <input
          ref={input}
          role="combobox"
          aria-label="Search files"
          aria-expanded={open}
          aria-controls="finder-panel"
          aria-activedescendant={open && at >= 0 ? `finder-${at}` : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder={chips.length ? "Search in these" : "Search names, folders, tags, cameras, dates"}
          value={text}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setText(e.target.value);
            setOpen(true);
            setAt(-1);
            if (!e.target.value) onChange({ q: "" });
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (!open) return setOpen(true);
              const step = e.key === "ArrowDown" ? 1 : -1;
              setAt((i) => (i + step >= options.length ? -1 : i + step < -1 ? options.length - 1 : i + step));
            } else if (e.key === "Enter") {
              if (at >= 0) options[at]?.run();
              else search(text.trim());
            } else if (e.key === "Escape") {
              e.stopPropagation();
              close();
            } else if (e.key === "Backspace" && !text && chips.length) onChange(chips[chips.length - 1].clear);
          }}
        />
        {text ? (
          <button className="fd-clear" aria-label="Clear search" onClick={() => { setText(""); onChange({ q: "" }); input.current?.focus(); }}>
            <X size={15} />
          </button>
        ) : (
          <kbd>⌘K</kbd>
        )}
      </div>
      {open && (
        <div className={`fd-panel ${typed ? "typing" : ""}`} id="finder-panel" role="listbox" aria-label="Suggestions" onPointerDown={(e) => e.preventDefault()}>
          <div className="fd-ways">
            {!typed && recent.length > 0 && (
              <section>
                <h2>Recent</h2>
                {recent.map((r) => (
                  <div key={r} {...row(`r-${r}`)}>
                    <Clock size={15} />
                    <span>{r}</span>
                  </div>
                ))}
              </section>
            )}
            {groups.map((g) => (
              <section key={g}>
                <h2>{g}</h2>
                {ways.filter((w) => w.group === g).map((w) => (
                  <div key={w.key} {...row(w.key)}>
                    {w.icon}
                    <span>
                      <Marked text={w.label} words={words} />
                    </span>
                    {w.note && <small>{w.note}</small>}
                  </div>
                ))}
              </section>
            ))}
          </div>
          {typed && (
            <div className="fd-photos">
              {photos.length > 0 ? (
                <>
                  <div className="fd-grid">
                    {photos.map((p) => (
                      <div key={p.id} {...row(`p-${p.id}`)} title={p.name}>
                        <Preview item={p} />
                        <strong>
                          <Marked text={p.name} words={words} />
                        </strong>
                        <small>{when(p.date_taken)}</small>
                      </div>
                    ))}
                  </div>
                  <button className="fd-all" onClick={() => search(typed)}>
                    Show {found.data!.total === 1 ? "the file" : `all ${found.data!.total.toLocaleString()}`} <kbd>↵</kbd>
                  </button>
                </>
              ) : (
                <p>{found.isFetching ? "Looking…" : `No files match “${typed}”${chips.length ? " with these filters" : ""}.`}</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
