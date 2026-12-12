"use client";

import { useEffect } from "react";

/** Sets --u on :root from content width (Calm layout unit). */
export function useLayoutUnit() {
  useEffect(() => {
    const set = () => {
      const w = document.documentElement.clientWidth;
      const u = w > 820 ? w / 1440 : Math.min(w / 390, 1.5);
      document.documentElement.style.setProperty("--u", `${u}px`);
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
}
