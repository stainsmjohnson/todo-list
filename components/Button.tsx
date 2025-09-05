"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary";

type Props = {
  variant?: ButtonVariant;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export default function Button({ 
  variant = "primary", 
  type = "button", 
  onClick, 
  children, 
  className = "",
  disabled = false 
}: Props) {
  const baseStyles = {
    borderRadius: 5,
    padding: "10px 18px",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: "14px",
    fontWeight: 500,
    transition: "all 0.2s ease",
    opacity: disabled ? 0.6 : 1,
    minWidth: "100px"
  };

  const variantStyles = {
    primary: {
      background: "#034EA2",
      color: "#fff",
    },
    secondary: {
      background: "#fff",
      color: "#0a4a93",
      border: "1px solid #034EA2",
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...variantStyles[variant],
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={combinedStyles}
      className={className}
    >
      {children}
    </button>
  );
}
