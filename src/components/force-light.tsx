"use client";

import { useEffect } from "react";

/** The business pages have one light look. The visitor's saved theme still applies on /dev and /projects. */
export function ForceLight() {
  useEffect(() => {
    const root = document.documentElement;
    const before = root.dataset.theme;
    root.dataset.theme = "light";
    return () => {
      if (before) root.dataset.theme = before;
    };
  }, []);
  return null;
}
