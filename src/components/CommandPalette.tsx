"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { portfolioConfig } from "@/data/portfolio";
import { buildGmailComposeHref, isPlaceholderValue } from "@/lib/validation";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface CommandPaletteProps {
  hasResume: boolean;
}

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Projects" | "Actions";
  hint?: string;
  onSelect: () => void;
  icon?: "arrow" | "copy" | "check" | "download" | "theme" | "github" | "linkedin";
}

const SECTION_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills & Stack" },
  { id: "projects", label: "Projects & Work" },
  { id: "experience", label: "Experience" },
  { id: "activities", label: "Leadership & Speaking" },
  { id: "certifications", label: "Achievements & Certifications" },
  { id: "gallery", label: "Moments & Achievements Gallery" },
  { id: "resume", label: "Resume" },
  { id: "business-card", label: "Digital Business Card & QR" },
  { id: "contact", label: "Contact" },
];

export function CommandPalette({ hasResume }: CommandPaletteProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("smr-open-cmdk", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("smr-open-cmdk", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 40);
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      setOpen(false);
      fn();
    };

    const navItems: CommandItem[] = SECTION_LINKS.map((s) => ({
      id: `nav-${s.id}`,
      label: s.label,
      group: "Navigate",
      hint: `#${s.id}`,
      icon: "arrow",
      onSelect: closeAnd(() => {
        const el = document.getElementById(s.id);
        if (el) {
          window.history.pushState(null, "", `#${s.id}`);
          window.dispatchEvent(
            new CustomEvent("smr-navigate-section", { detail: { sectionId: s.id } })
          );
        } else {
          router.push(`/#${s.id}`);
        }
      }),
    }));

    const projectItems: CommandItem[] = portfolioConfig.projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      group: "Projects",
      hint: p.status,
      icon: "arrow",
      onSelect: closeAnd(() => {
        router.push(`/projects/${p.id}`);
      }),
    }));

    const actions: CommandItem[] = [
      {
        id: "act-theme",
        label: "Toggle Dark / Light Theme",
        group: "Actions",
        icon: "theme",
        onSelect: closeAnd(() => {
          const current = document.documentElement.getAttribute("data-theme");
          const next = current === "light" ? "dark" : "light";
          document.documentElement.setAttribute("data-theme", next);
          try {
            localStorage.setItem("smr-theme", next);
          } catch {
            // ignore
          }
          window.dispatchEvent(new Event("smr-theme-change"));
        }),
      },
      {
        id: "act-compose-email",
        label: "Compose Email (Gmail)",
        group: "Actions",
        hint: "Mail",
        icon: "arrow",
        onSelect: closeAnd(() => {
          window.open(
            buildGmailComposeHref(portfolioConfig.socials.email),
            "_blank",
            "noopener,noreferrer"
          );
        }),
      },
      {
        id: "act-copy-email",
        label: `Copy Email (${portfolioConfig.socials.email})`,
        group: "Actions",
        icon: copied ? "check" : "copy",
        onSelect: () => {
          navigator.clipboard?.writeText(portfolioConfig.socials.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 650);
        },
      },
    ];

    actions.push({
      id: "act-resume",
      label: hasResume ? "Request Resume via Email (Gmail)" : "Request Resume via Email (Gmail)",
      group: "Actions",
      hint: "Email",
      icon: "arrow",
      onSelect: closeAnd(() => {
        window.open(
          buildGmailComposeHref(portfolioConfig.socials.email, {
            subject: "Resume Request — Skanda M Rao",
            message:
              "Hi Skanda,\n\nI came across your portfolio and would appreciate a copy of your latest resume.\n\nBest regards,",
          }),
          "_blank",
          "noopener,noreferrer"
        );
      }),
    });

    if (!isPlaceholderValue(portfolioConfig.socials.github)) {
      actions.push({
        id: "act-github",
        label: "Open GitHub Profile",
        group: "Actions",
        icon: "github",
        onSelect: closeAnd(() => {
          window.open(portfolioConfig.socials.github, "_blank", "noopener,noreferrer");
        }),
      });
    }

    if (!isPlaceholderValue(portfolioConfig.socials.linkedin)) {
      actions.push({
        id: "act-linkedin",
        label: "Open LinkedIn Profile",
        group: "Actions",
        icon: "linkedin",
        onSelect: closeAnd(() => {
          window.open(portfolioConfig.socials.linkedin, "_blank", "noopener,noreferrer");
        }),
      });
    }

    return [...actions, ...navItems, ...projectItems];
  }, [copied, hasResume, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const safeActive = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const renderIcon = (icon?: CommandItem["icon"]) => {
    switch (icon) {
      case "copy":
        return <Copy className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />;
      case "check":
        return <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />;
      case "download":
        return <Download className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />;
      case "theme":
        return (
          <span className="text-[var(--muted)]" aria-hidden="true">
            <Sun className="hidden h-3.5 w-3.5 [html[data-theme=dark]_&]:block" />
            <Moon className="block h-3.5 w-3.5 [html[data-theme=dark]_&]:hidden" />
          </span>
        );
      case "github":
        return <GitHubIcon className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />;
      case "linkedin":
        return <LinkedInIcon className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />;
      default:
        return <ArrowRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />;
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex(
                      (prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1)
                    );
                  } else if (e.key === "Enter" && filtered[safeActive]) {
                    e.preventDefault();
                    filtered[safeActive].onSelect();
                  }
                }}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-[var(--muted)]">
                  No matches found.
                </p>
              ) : (
                <ul role="listbox">
                  {filtered.map((item, idx) => {
                    const active = idx === safeActive;
                    return (
                      <li key={item.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                            active
                              ? "bg-[var(--surface-2)] text-[var(--text)]"
                              : "text-[var(--muted)] hover:bg-[var(--surface-2)]/60"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {renderIcon(item.icon)}
                            <span className="truncate">{item.label}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-[var(--muted)] uppercase">
                            {item.hint || item.group}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-2)]/50 px-4 py-2 font-mono text-[10px] text-[var(--muted)]">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
