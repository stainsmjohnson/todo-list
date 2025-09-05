"use client";

import React, { useState } from "react";
import styles from "../app/page.module.css";

type Props = {
  title: string;
  count?: number;
  expanded: boolean;
  children: React.ReactNode;
};

export default function Section({ title, count, expanded: defaultExpanded , children }: Props) {
  const [expanded, setExpanded] = useState(defaultExpanded)


  const onToggle = () => {
    setExpanded(pre => !pre)
  }

  if(count === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <button className={styles.sectionHeader} onClick={onToggle} aria-expanded={expanded}>
        <div>
          <span className={styles.sectionTitle}>{title}</span>
          {!!count && <span className={styles.sectionCount}>({count})</span>}
        </div>
        <span className={expanded ? styles.chevronUp : styles.chevronDown} aria-hidden>
          ▾
        </span>
      </button>
      {expanded && <div className={styles.sectionBody}>{children}</div>}
    </section>
  );
}

