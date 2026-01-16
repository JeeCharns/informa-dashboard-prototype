"use client";

/**
 * MetadataItem Component
 * Displays metadata with an icon and text (e.g., time, location).
 */

import Icon from "../navigation/Icon";

export type MetadataMode = "light" | "dark";

export interface MetadataItemProps {
  icon: string;
  text: string;
  mode?: MetadataMode;
  className?: string;
}

export default function MetadataItem({
  icon,
  text,
  mode = "light",
  className = "",
}: MetadataItemProps) {
  const isLight = mode === "light";

  const textColorClass = isLight ? "text-neutral-500" : "text-white-opacity-70";

  const iconColorClass = isLight ? "text-neutral-500" : "text-white-opacity-70";

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <Icon name={icon} size={16} className={iconColorClass} />
      <span className={`text-body-5 ${textColorClass}`}>{text}</span>
    </div>
  );
}
