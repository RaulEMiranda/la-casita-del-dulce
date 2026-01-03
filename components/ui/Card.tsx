// src/components/ui/Card.tsx

import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export const Card = ({
  children,
  className = "",
  hover = false,
  gradient = false,
  ...props
}: CardProps) => {
  const baseStyles =
    "bg-[var(--color-surface)] rounded-xl p-6 transition-all duration-300";
  const hoverStyles = hover
    ? "hover-lift card-shadow hover:card-shadow-hover cursor-pointer"
    : "card-shadow";
  const gradientStyles = gradient
    ? "bg-gradient-to-br from-white to-[var(--color-surface-alt)]"
    : "";

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardImage = ({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) => (
  <div className={`overflow-hidden rounded-lg mb-4 ${className}`}>
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover hover-scale transition-transform duration-500"
      loading="lazy"
    />
  </div>
);

export const CardTitle = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <h3 className={`text-xl font-bold text-neutral-dark mb-2 ${className}`}>
    {children}
  </h3>
);

export const CardDescription = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => <p className={`text-neutral mb-4 ${className}`}>{children}</p>;

export const CardPrice = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <p className={`text-2xl font-bold text-primary ${className}`}>{children}</p>
);
