"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const pages = ["Home", "Services", "Work", "About", "Insights"];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    setOpen(false);
  }, [path]);
  function changeTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      /* Use the current tab when storage is disabled. */
    }
  }
  const links = pages.map((name) => {
    const href = name === "Home" ? "/" : "/" + name.toLowerCase();
    const active = path === href || path.startsWith(href + "/");
    return (
      <Link
        key={name}
        href={href}
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen(false)}
      >
        {name}
      </Link>
    );
  });
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Ashok Subramanian home"
          onClick={() => setOpen(false)}
        >
          <svg
            width="57"
            height="34"
            viewBox="0 0 58 30"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 28 15 2h7l6 26h-8l-3.6-16-9 16ZM51 2H35q-7 0-8 7t7 9l7 1q3 2-1 3H29l2 6h11q7 0 8-7t-7-9l-7-1q-3-2 1-3h11Z" />
            <circle cx="54" cy="25.2" r="3" fill="var(--accent)" />
          </svg>
        </Link>
        <nav className="wide-nav">{links}</nav>
        <div className="header-tools">
          <button
            type="button"
            className="round theme"
            onClick={changeTheme}
            aria-label="Toggle light and dark mode"
          >
            <Sun size={19} />
            <Moon size={18} />
          </button>
          <Link href="/contact" className="talk" onClick={() => setOpen(false)}>
            Let’s Talk <ArrowUpRight size={17} />
          </Link>
          <button
            className="round menu"
            ref={toggle}
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="small-nav"
            initial={{ opacity: 0, y: reduce ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {links}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
