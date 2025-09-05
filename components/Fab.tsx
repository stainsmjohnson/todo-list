"use client";

import React from "react";
import Link from "next/link";
import styles from "../app/page.module.css";

type Props = {
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
  children?: React.ReactNode;
};

export default function Fab({ href, onClick, ariaLabel = "Action", children = "" }: Props) {
  if (href) {
    return (
      <Link href={href} className={styles.fab} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={styles.fab} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
}


