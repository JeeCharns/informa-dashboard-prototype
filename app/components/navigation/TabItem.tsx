"use client";

/**
 * TabItem Component
 * Tab navigation item with active state indicator border.
 */

export type TabItemState = "default" | "active";

export interface TabItemProps {
  state?: TabItemState;
  label: string;
  onClick?: () => void;
}

export default function TabItem({ state = "default", label, onClick }: TabItemProps) {
  const isActive = state === "active";

  return (
    <button
      className={`
        flex items-center pb-2 cursor-pointer transition-colors
        ${isActive ? "border-b-2 border-primary-600" : ""}
      `}
      onClick={onClick}
    >
      <span
        className={`
          leading-tight
          ${isActive ? "text-body-5 text-primary-600" : "text-body-light-5 text-neutral-800"}
        `}
      >
        {label}
      </span>
    </button>
  );
}
