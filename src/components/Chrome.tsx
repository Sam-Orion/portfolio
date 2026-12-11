"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile, sections } from "@/data/profile";
import { useSite } from "./SiteProvider";

type CommandId =
  | "about" | "work" | "path" | "keys" | "activity" | "contact"
  | "email" | "copy" | "github" | "linkedin" | "leetcode" | "motion" | "theme";
type Command = { id: CommandId; label: string; kind: string };

const COMMANDS: Command[] = [
  { id: "about", label: "Go to approach", kind: "jump" },
  { id: "work", label: "Go to experiments", kind: "jump" },
  { id: "path", label: "Go to path", kind: "jump" },
  { id: "keys", label: "Go to tools", kind: "jump" },
  { id: "activity", label: "Go to activity", kind: "jump" },
  { id: "contact", label: "Go to contact", kind: "jump" },
  { id: "email", label: "Email me", kind: "action" },
  { id: "copy", label: "Copy email address", kind: "action" },
  { id: "github", label: "Open GitHub", kind: "link" },
  { id: "linkedin", label: "Open LinkedIn", kind: "link" },
  { id: "leetcode", label: "Open LeetCode", kind: "link" },
  { id: "motion", label: "Toggle reduce motion", kind: "setting" },
  { id: "theme", label: "Change colour theme", kind: "setting" },
];

const subscribeNone = () => () => {};
const shortcutLabel = () =>
  window.matchMedia("(hover: none)").matches
    ? "Menu"
    : /Mac|iPhone|iPad/.test(navigator.platform)
      ? "⌘K"
      : "Ctrl K";

/** Fixed UI: nav, section dots, command menu, motion toggle, toast. */
export default function Chrome() {
  const { calm, calmRef, toggleCalm, nextTheme, say, toast, toastOn } =
    useSite();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [active, setActive] = useState(0);
  const kLabel = useSyncExternalStore(subscribeNone, shortcutLabel, () => "⌘K");
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const go = useCallback(
    (id: string) =>
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: calmRef.current ? "auto" : "smooth" }),
    [calmRef],
  );

  const execute = (id: CommandId) => {
    switch (id) {
      case "email":
        window.location.assign(`mailto:${profile.email}`);
        break;
      case "copy":
        void navigator.clipboard?.writeText(profile.email);
        say("Email copied");
        break;
      case "github":
      case "linkedin":
      case "leetcode":
        window.open(profile.links[id], "_blank", "noopener");
        break;
      case "motion":
        toggleCalm();
        break;
      case "theme":
        nextTheme();
        break;
      default:
        go(id);
    }
  };

  const shown = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const index = Math.min(sel, Math.max(0, shown.length - 1));

  const openPalette = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setSel(0);
    setOpen(true);
  }, []);
  const closePalette = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  // Keyboard shortcuts: Cmd/Ctrl+K and "/".
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closePalette();
        else openPalette();
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, openPalette, closePalette]);

  // Highlight the current section dot.
  useEffect(() => {
    const tick = () => {
      const mid = window.innerHeight * 0.5;
      let on = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) on = i;
      });
      setActive(on);
    };
    const raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", tick, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", tick);
    };
  }, []);

  const run = (i: number) => {
    const c = shown[i];
    if (!c) return;
    closePalette();
    window.setTimeout(() => execute(c.id), 30);
  };

  const onPaletteKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel(Math.min(shown.length - 1, index + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel(Math.max(0, index - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(index);
    } else if (e.key === "Escape") {
      closePalette();
    }
  };

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <nav aria-label="Main">
        <a
          className="me"
          href="#top"
          title="Click to change the colour theme"
          onClick={(e) => {
            e.preventDefault();
            nextTheme();
          }}
        >
          {profile.name.split(" ")[0].toLowerCase()}.misra
        </a>
        <div>
          <a href="#work">experiments</a>
          <a href="#about">approach</a>
          <a href="#contact">contact</a>
          <button
            type="button"
            className="kbtn"
            aria-label="Open command menu"
            onClick={openPalette}
          >
            {kLabel}
          </button>
        </div>
      </nav>

      <div id="dots" aria-label="Sections">
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={i === active ? "on" : undefined}
            aria-label={s.label}
            aria-current={i === active ? "true" : undefined}
          >
            <span>{s.label}</span>
          </a>
        ))}
      </div>

      <button
        id="rm"
        type="button"
        aria-pressed={calm}
        onClick={toggleCalm}
      >
        {calm ? "Motion: reduced" : "Reduce motion"}
      </button>

      <div
        id="pal"
        className={open ? "open" : undefined}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        aria-hidden={!open}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) closePalette();
        }}
      >
        <div className="box">
          <input
            id="pin"
            ref={input}
            role="combobox"
            aria-expanded="true"
            aria-controls="plist"
            aria-activedescendant={shown[index] ? `opt-${index}` : undefined}
            placeholder="Jump to a section or run a command"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSel(0);
            }}
            onKeyDown={onPaletteKey}
            tabIndex={open ? 0 : -1}
          />
          <ul id="plist" role="listbox">
            {shown.length === 0 ? (
              <li role="option" aria-selected="false" style={{ cursor: "default" }}>
                No match. Try “contact” or “theme”.
              </li>
            ) : (
              shown.map((c, i) => (
                <li
                  key={c.id}
                  id={`opt-${i}`}
                  role="option"
                  aria-selected={i === index}
                  onClick={() => run(i)}
                  onMouseMove={() => setSel(i)}
                >
                  <span>{c.label}</span>
                  <small>{c.kind}</small>
                </li>
              ))
            )}
          </ul>
          <div className="hint">↑ ↓ to move · enter to run · esc to close</div>
        </div>
      </div>

      <div id="toast" role="status" className={toastOn ? "show" : undefined}>
        {toast}
      </div>
    </>
  );
}
