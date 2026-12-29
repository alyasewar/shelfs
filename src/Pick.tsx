import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";

export type Choice<T extends string> = {
  value: T;
  label: string;
  /** Small text on the right, such as how many files. */
  note?: string;
  color?: string;
  icon?: ReactNode;
};

/** A drop-down in the app's own style. Arrow keys, Home, End, Enter, Escape and typing a name all work. */
export function Pick<T extends string>({
  label,
  value,
  choices,
  onChange,
  wide = false,
}: {
  label: string;
  value: T;
  choices: Choice<T>[];
  onChange: (value: T) => void;
  wide?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const typed = useRef({ text: "", when: 0 });
  const chosen = choices.find((c) => c.value === value) ?? choices[0];

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  useEffect(() => {
    if (open) document.getElementById(`${id}-${at}`)?.scrollIntoView({ block: "nearest" });
  }, [open, at, id]);

  function show() {
    setAt(Math.max(0, choices.findIndex((c) => c.value === value)));
    setOpen(true);
  }
  function choose(index: number) {
    setOpen(false);
    if (choices[index] && choices[index].value !== value) onChange(choices[index].value);
  }
  function key(e: React.KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step || e.key === "Home" || e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      if (!open) show();
      else if (step) setAt((i) => (i + step + choices.length) % choices.length);
      else setAt(e.key === "Home" ? 0 : choices.length - 1);
    } else if (e.key === "Enter" || (e.key === " " && !typed.current.text)) {
      e.preventDefault();
      if (open) choose(at);
      else show();
    } else if (e.key === "Escape" && open) {
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      // Letters jump to a choice here; they must not also trigger the app's one-key shortcuts.
      e.stopPropagation();
      const now = Date.now();
      typed.current = { text: (now - typed.current.when < 700 ? typed.current.text : "") + e.key.toLowerCase(), when: now };
      const found = choices.findIndex((c) => c.label.toLowerCase().startsWith(typed.current.text));
      if (found >= 0) {
        if (!open) setOpen(true);
        setAt(found);
      }
    }
  }
  return (
    <div className={`pk ${wide ? "wide" : ""}`} ref={root} onKeyDown={key}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${at}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
      >
        {chosen?.color && <i style={{ background: chosen.color }} />}
        {chosen?.icon}
        <span>{chosen?.label}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div className="pk-list" role="listbox" id={`${id}-list`} aria-label={label}>
          {choices.map((c, i) => (
            <div
              key={c.value || "none"}
              id={`${id}-${i}`}
              role="option"
              aria-selected={c.value === value}
              className={i === at ? "at" : ""}
              onPointerMove={() => setAt(i)}
              onClick={() => choose(i)}
            >
              {c.color ? <i style={{ background: c.color }} /> : c.icon}
              <span>{c.label}</span>
              {c.note && <small>{c.note}</small>}
              <Check size={14} className="pk-check" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
