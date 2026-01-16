"use client";

/**
 * Card Component
 * Base card component with support for different variants and color modes.
 * Variants: default (white), secondary (light blue), primary (dark blue), hero (with background image)
 */

import Image from "next/image";
import { ReactNode } from "react";

export type CardVariant = "default" | "secondary" | "primary" | "hero";

export interface CardProps {
  variant?: CardVariant;
  backgroundImage?: string;
  className?: string;
  children: ReactNode;
}

export default function Card({
  variant = "default",
  backgroundImage,
  className = "",
  children,
}: CardProps) {
  const baseStyles = "flex flex-col p-5 rounded-lg min-h-80 relative overflow-hidden";

  const variantStyles: Record<CardVariant, string> = {
    default: "bg-white",
    secondary: "bg-primary-100",
    primary: "bg-primary-700",
    hero: "",
  };

  const isHero = variant === "hero" && backgroundImage;

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {isHero && (
        <div className="absolute inset-0 pointer-events-none rounded-lg">
          <Image
            alt=""
            className="absolute size-full object-cover rounded-lg"
            src={backgroundImage}
            fill
            unoptimized
          />
          <div className="absolute inset-0 bg-black-opacity-60 rounded-lg" />
        </div>
      )}
      {children}
    </div>
  );
}
