"use client";

import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "" : "light"
    );
  }, [isDark]);

  return (
    <button
      className={styles.toggle}
      id="themeToggle"
      onClick={() => setIsDark((v) => !v)}
      aria-label="Toggle theme"
    >
      <span className={styles.icon}>{isDark ? "🌙" : "☀️"}</span>
      {isDark ? "Dark" : "Light"}
    </button>
  );
}
