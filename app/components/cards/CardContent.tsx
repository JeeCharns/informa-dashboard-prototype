"use client";

/**
 * CardContent Component
 * Content section for cards with title, subtitle, and description options.
 */

export type CardContentMode = "light" | "dark";

export interface CardContentProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  mode?: CardContentMode;
  className?: string;
}

export default function CardContent({
  eyebrow,
  title,
  subtitle,
  description,
  mode = "light",
  className = "",
}: CardContentProps) {
  const isLight = mode === "light";

  const eyebrowColorClass = isLight ? "text-primary-600" : "text-primary-200";

  const titleColorClass = isLight ? "text-primary-600" : "text-primary-200";

  const subtitleColorClass = isLight ? "text-neutral-600" : "text-white-opacity-70";

  const descriptionColorClass = isLight ? "text-neutral-600" : "text-white-opacity-70";

  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      {eyebrow && <span className={`text-heading-6 ${eyebrowColorClass}`}>{eyebrow}</span>}
      {title && <span className={`text-heading-5 ${titleColorClass}`}>{title}</span>}
      {subtitle && <span className={`text-heading-5 ${subtitleColorClass}`}>{subtitle}</span>}
      {description && <p className={`text-body-light-3 ${descriptionColorClass}`}>{description}</p>}
    </div>
  );
}
