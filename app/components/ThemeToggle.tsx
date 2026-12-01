import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/** Where the reader's choice is kept. The script in app/root.tsx reads the same key before the page paints. */
export const THEME_KEY = "theme";

/**
 * Switches between the light and the dark colour scheme.
 *
 * The site always opens in light. It never follows the system setting: the
 * scheme changes only when the reader presses this button, and the choice is
 * remembered on this device.
 */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // The page may already be dark from a remembered choice.
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const button = useRef<HTMLButtonElement>(null);

  function apply(next: boolean) {
    setDark(next);
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      // Storage can be unavailable in private windows. The switch still works for this visit.
    }
  }

  function toggle() {
    const next = !dark;
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition || !button.current) {
      apply(next);
      return;
    }

    // The new scheme opens as a circle centred on the button and grows to cover the page.
    const box = button.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    root.dataset.switching = "";
    const transition = document.startViewTransition(() => flushSync(() => apply(next)));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 480, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
    transition.finished.finally(() => {
      delete root.dataset.switching;
    });
  }

  const action = dark ? "Light" : "Dark";

  return (
    <button ref={button} type="button" className="theme-toggle js-only" onClick={toggle} aria-label={`Switch to ${action.toLowerCase()} scheme`}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
      <span>{action}</span>
    </button>
  );
}
