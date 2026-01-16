"use client";

/**
 * MenuItem Component
 * Side menu item with icon, optional text label, and multiple state variants.
 * Used in the main sidebar navigation.
 * Includes CSS hover state for interactive feedback.
 */

import Image from "next/image";
import Icon from "./Icon";

export type MenuItemState = "default" | "active" | "hover" | "hover-tooltip";
export type MenuItemSize = "lg" | "md";

export interface MenuItemProps {
  state?: MenuItemState;
  showText?: boolean;
  size?: MenuItemSize;
  isCompany?: boolean;
  icon?: string;
  label?: string;
  companyImageSrc?: string;
  onClick?: () => void;
  className?: string;
}

export default function MenuItem({
  state = "default",
  showText = false,
  size = "lg",
  isCompany = false,
  icon = "home",
  label = "Home",
  companyImageSrc,
  onClick,
  className = "",
}: MenuItemProps) {
  const isActive = state === "active";
  const isLarge = size === "lg";

  const sizeClasses = isLarge ? "size-12" : "size-10";
  const iconSize = isLarge ? 28 : 24;

  // Company avatar variant
  if (isCompany && companyImageSrc) {
    return (
      <button
        className={`
          relative flex items-center justify-center rounded-sm
          ${sizeClasses} border border-neutral-900
          transition-colors cursor-pointer
          ${className}
        `}
        onClick={onClick}
      >
        <Image src={companyImageSrc} alt="Company" fill className="object-cover rounded-sm" />
      </button>
    );
  }

  // Text + Icon variant (expanded menu)
  if (showText) {
    return (
      <button
        className={`
          group flex flex-col items-center justify-center gap-0 rounded-sm
          transition-colors cursor-pointer
          ${className}
        `}
        onClick={onClick}
      >
        {/* Icon container with hover background */}
        <div
          className={`
            flex items-center p-1 rounded-sm transition-colors
            ${isActive ? "bg-[#223044]" : "group-hover:bg-[#313c4f]"}
          `}
        >
          <Icon
            name={icon}
            size={24}
            weight={isActive ? "regular" : "light"}
            className={isActive ? "text-white" : "text-neutral-200"}
          />
        </div>
        {/* Label */}
        <span
          className={`
            text-[10px] font-secondary leading-tight transition-colors
            ${isActive ? "text-white/90" : "text-white/70 group-hover:text-white/50"}
          `}
        >
          {label}
        </span>
      </button>
    );
  }

  // Icon-only variant (collapsed menu)
  return (
    <button
      className={`
        group flex items-center justify-center rounded-lg
        ${sizeClasses}
        ${isActive ? "bg-[#223044]" : "hover:bg-[#223044]"}
        transition-colors cursor-pointer
        ${className}
      `}
      onClick={onClick}
    >
      <Icon
        name={icon}
        size={iconSize}
        weight={isActive ? "regular" : "light"}
        className={isActive ? "text-white" : "text-neutral-200"}
      />
    </button>
  );
}
