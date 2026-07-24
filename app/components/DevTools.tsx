"use client";

import { useEffect } from "react";

export function DevTools() {
  useEffect(() => {
    const enabled =
      process.env.NODE_ENV === "development" &&
      new URLSearchParams(window.location.search).has("devtools");
    if (!enabled) {
      return;
    }
    void import("react-scan").then(({ scan }) => {
      scan({ enabled: true, log: false, showToolbar: false });
    });
    void import("react-grab");
  }, []);

  return null;
}
