"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Button } from "./ui/button";
import { inkContour } from "@/lib/ink-reveal";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
let transitioning = false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const dark = mounted && resolvedTheme === "dark";

  function toggleTheme(button: HTMLButtonElement) {
    if (transitioning) return;

    const next = dark ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      flushSync(() => {
        setTheme(next);
        root.classList.remove("light", "dark");
        root.classList.add(next);
      });
    };

    if (!document.startViewTransition) {
      apply();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.max(
      Math.hypot(x, y),
      Math.hypot(window.innerWidth - x, y),
      Math.hypot(x, window.innerHeight - y),
      Math.hypot(window.innerWidth - x, window.innerHeight - y)
    );
    // The opaque center of the mask extends at least 22% of its width.
    const size = Math.ceil(radius / 0.22) + 2;
    root.style.setProperty("--ink-x", `${x}px`);
    root.style.setProperty("--ink-y", `${y}px`);
    root.style.setProperty("--ink-size", `${size}px`);
    root.style.setProperty("--ink-half-size", `${size / 2}px`);
    root.classList.add("ink-transition");
    const flowing = CSS.supports("clip-path", 'path("M 0 0 L 1 0 L 1 1 Z")');
    if (flowing) {
      root.style.setProperty("--ink-clip", inkContour(x, y, radius, 0));
      root.classList.add("ink-flow");
    }
    let frame = 0;
    transitioning = true;

    const cleanup = () => {
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("ink-transition", "ink-flow");
      root.style.removeProperty("--ink-clip");
      for (const name of ["--ink-x", "--ink-y", "--ink-size", "--ink-half-size"]) {
        root.style.removeProperty(name);
      }
      transitioning = false;
    };

    try {
      const transition = document.startViewTransition(apply);
      void transition.ready.then(() => {
        if (!flowing) return;
        const start = performance.now();
        const advance = (now: number) => {
          const progress = Math.min(1, (now - start) / 1800);
          root.style.setProperty("--ink-clip", inkContour(x, y, radius, progress));
          if (progress < 1) frame = window.requestAnimationFrame(advance);
        };
        frame = window.requestAnimationFrame(advance);
      }, () => {});
      void transition.finished.then(cleanup, cleanup);
    } catch {
      cleanup();
      apply();
    }
  }

  return (
    <Button
      type="button"
      aria-label="Toggle color theme"
      className=" bg-[#FF5232] p-2 rounded-full text-white cursor-pointer focus-visible:ring-2 focus-visible:ring-[#FF5232]"
      onClick={(event) => toggleTheme(event.currentTarget)}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
