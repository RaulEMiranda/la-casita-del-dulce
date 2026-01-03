import React from "react";
import { Container } from "./Container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  background?: "default" | "alt" | "gradient";
}

export const Section = ({
  children,
  className = "",
  title,
  subtitle,
  background = "default",
}: SectionProps) => {
  const backgrounds = {
    default: "bg-[var(--color-background)]",
    alt: "bg-[var(--color-surface-alt)]",
    gradient:
      "bg-gradient-to-b from-[var(--color-background)] to-[var(--color-surface-alt)]",
  };

  return (
    <section
      className={`py-16 sm:py-20 lg:py-24 ${backgrounds[background]} ${className}`}
    >
      <Container>
        {(title || subtitle) && (
          <div className="text-center mb-12 animate-fade-in-up">
            {title && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-dark mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-neutral max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
};
