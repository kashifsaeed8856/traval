"use client";

/* From Uiverse.io by mrhyddenn - https://uiverse.io/mrhyddenn/calm-snail-67
MIT License, Copyright (c) mrhyddenn */

import { useEffect, useState } from "react";
import styles from "./InitialLoadingOverlay.module.css";

export function InitialLoadingOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startedAt = performance.now();
    let hideTimer: number | undefined;

    const hideAfterLoad = () => {
      const remaining = Math.max(0, 1500 - (performance.now() - startedAt));
      hideTimer = window.setTimeout(() => setVisible(false), remaining);
    };

    if (document.readyState === "complete") {
      hideAfterLoad();
    } else {
      window.addEventListener("load", hideAfterLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", hideAfterLoad);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.overlay} aria-busy="true" aria-label="Loading Salman Sports" role="status">
      <span className="sr-only">Loading Salman Sports</span>
      <div className={styles.loader} aria-hidden="true" />
    </div>
  );
}
