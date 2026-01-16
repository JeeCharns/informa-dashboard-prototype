"use client";

/**
 * NavItem Component
 * Navigation item with support for different types (Default, Dot, Number, Tag) and states.
 */

import Icon from "./Icon";

export type NavItemType = "default" | "dot" | "number" | "tag";
export type NavItemState = "default" | "active";

export interface NavItemProps {
  type?: NavItemType;
  state?: NavItemState;
  label: string;
  icon?: string;
  count?: number;
  tagText?: string;
  onClick?: () => void;
}

export default function NavItem({
  type = "default",
  state = "default",
  label,
  icon = "flare",
  count,
  tagText = "New",
  onClick,
}: NavItemProps) {
  const isActive = state === "active";

  const containerClasses = `
    flex items-center justify-between p-3 w-full cursor-pointer
    ${isActive ? "bg-primary-100 rounded-sm" : "hover:bg-neutral-50 rounded-sm"}
    transition-colors
  `;

  return (
    <div className={containerClasses} onClick={onClick} role="button" tabIndex={0}>
      {/* Left: Icon + Label */}
      <div className="flex items-center gap-2">
        <Icon name={icon} size={20} className="text-neutral-800" />
        <span className="text-body-4 text-neutral-800">{label}</span>
      </div>

      {/* Right: Type-specific indicator */}
      {type === "default" && (
        <Icon name="keyboard_arrow_down" size={20} className="text-neutral-400" />
      )}

      {type === "dot" && <span className="w-2 h-2 rounded-full bg-error-600" />}

      {type === "number" && count !== undefined && (
        <span className="text-body-7 text-neutral-800">{count}</span>
      )}

      {type === "tag" && (
        <span className="text-body-7 bg-primary-100 text-primary-600 px-1 py-0.5 rounded-full">
          {tagText}
        </span>
      )}
    </div>
  );
}
