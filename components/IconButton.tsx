"use client";

import React from "react";
import Link from "next/link";
import styles from "../app/page.module.css";

type Props = {
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
  children: React.ReactNode;
  className?: string;
};

export default function IconButton({ href, onClick, ariaLabel, children, className }: Props) {
  const buttonClass = `${styles.iconBtn} ${className || ""}`.trim();

  if (href) {
    return (
      <Link href={href} className={buttonClass} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={buttonClass} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
}
