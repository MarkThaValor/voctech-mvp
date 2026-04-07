"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

export function ThemeColorSync() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const themeColor = resolvedTheme === "dark" ? "#020617" : "#fdfdfd";

    // Update the meta tag dynamically
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', themeColor);

    // Also update safari pinned tab color if needed
    let maskIcon = document.querySelector('link[rel="mask-icon"]');
    if (maskIcon) {
      maskIcon.setAttribute('color', resolvedTheme === "dark" ? "#3b82f6" : "#2563eb");
    }
  }, [resolvedTheme]);

  return null;
}
