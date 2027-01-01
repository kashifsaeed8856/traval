/* From Uiverse.io by mrhyddenn - https://uiverse.io/mrhyddenn/calm-snail-67
MIT License, Copyright (c) mrhyddenn */

import styles from "./loading.module.css";

export default function Loading() {
  return (
    <main className={styles.viewport} aria-busy="true" aria-label="Loading Salman Sports">
      <div className={styles.loading} role="status">
        <span className="sr-only">Loading Salman Sports</span>
        <div className={styles.loader} aria-hidden="true" />
      </div>
    </main>
  );
}
