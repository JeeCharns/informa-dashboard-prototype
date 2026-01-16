"use client";

/**
 * SubNavFolder Component
 * Collapsible folder item in the sub-navigation with label and dropdown indicator.
 */

import Icon from "./Icon";

export interface SubNavFolderProps {
  label: string;
  isExpanded?: boolean;
  onClick?: () => void;
}

export default function SubNavFolder({ label, isExpanded = false, onClick }: SubNavFolderProps) {
  return (
    <button className="flex items-center justify-between w-full cursor-pointer" onClick={onClick}>
      <span className="text-body-5 text-white/90">{label}</span>
      <Icon
        name={isExpanded ? "keyboard_arrow_up" : "keyboard_arrow_down"}
        size={20}
        className="text-neutral-200"
      />
    </button>
  );
}
