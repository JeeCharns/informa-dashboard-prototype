"use client";

/**
 * SubNavItem Component
 * Secondary navigation item with optional icon, label, and arrow indicator.
 * Supports both dark and light mode variants.
 */

import Icon from "./Icon";

export type SubNavItemState = "default" | "hover" | "active";

export interface SubNavItemProps {
  state?: SubNavItemState;
  showIcon?: boolean;
  darkMode?: boolean;
  showArrowRight?: boolean;
  icon?: string;
  label: string;
  onClick?: () => void;
}

export default function SubNavItem({
  state = "default",
  showIcon = true,
  darkMode = true,
  showArrowRight = false,
  icon = "home",
  label,
  onClick,
}: SubNavItemProps) {
  const isActive = state === "active";
  const isHover = state === "hover";

  const getBackgroundClass = () => {
    if (isActive || isHover) {
      return darkMode ? "bg-primary-800 rounded-lg" : "bg-primary-25 rounded-lg";
    }
    return "";
  };

  const getIconColor = () => {
    if (isActive) {
      return darkMode ? "text-white" : "text-neutral-800";
    }
    return darkMode ? "text-neutral-200" : "text-neutral-600";
  };

  const getTextColor = () => {
    if (isActive) {
      return darkMode ? "text-white/90" : "text-neutral-800";
    }
    return darkMode ? "text-white/70" : "text-neutral-600";
  };

  return (
    <button
      className={`
        flex items-center p-2 w-full cursor-pointer transition-colors
        ${showArrowRight ? "justify-between" : "gap-2"}
        ${getBackgroundClass()}
      `}
      onClick={onClick}
    >
      {showArrowRight ? (
        // Arrow right variant: icon + label on left, arrow on right
        <>
          <div className="flex items-center gap-2">
            {showIcon && <Icon name={icon} size={20} className={getIconColor()} />}
            <span className={`text-body-5 ${getTextColor()}`}>{label}</span>
          </div>
          <Icon name="keyboard_arrow_right" size={20} className={getIconColor()} />
        </>
      ) : (
        // Standard variant: icon + label
        <>
          {showIcon && <Icon name={icon} size={20} className={getIconColor()} />}
          <span className={`text-body-5 ${getTextColor()}`}>{label}</span>
        </>
      )}
    </button>
  );
}
