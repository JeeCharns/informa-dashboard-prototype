"use client";

/**
 * CardBody Component
 * Body section for cards with flexible content alignment.
 */

import { ReactNode } from "react";

export type CardBodyAlign = "start" | "end" | "center";

export interface CardBodyProps {
  align?: CardBodyAlign;
  className?: string;
  children: ReactNode;
}

export default function CardBody({ align = "end", className = "", children }: CardBodyProps) {
  const alignmentStyles: Record<CardBodyAlign, string> = {
    start: "justify-start",
    end: "justify-end",
    center: "justify-center",
  };

  return (
    <div className={`flex flex-1 flex-col pt-5 w-full ${alignmentStyles[align]} ${className}`}>
      {children}
    </div>
  );
}
