import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "success" | "warning";
  className?: string;
}

export const Badge = ({
  children,
  variant = "primary",
  className = "",
}: BadgeProps) => {
  const variants = {
    primary: "bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]",
    secondary:
      "bg-[var(--color-secondary-light)] text-[var(--color-secondary-dark)]",
    accent: "bg-[var(--color-accent-light)] text-[var(--color-accent-dark)]",
    success: "bg-[var(--color-success)]/20 text-[var(--color-success)]",
    warning: "bg-[var(--color-warning)]/20 text-[var(--color-warning)]",
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
