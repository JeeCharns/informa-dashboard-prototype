"use client";

/**
 * SubNav Component
 * Secondary navigation panel that slides in when a workspace is selected.
 * Supports title, overview item, labeled groups with collapsible folders.
 */

import { ReactNode } from "react";
import SubNavItem from "./SubNavItem";
import Icon from "./Icon";

export interface SubNavGroupItem {
  icon: string;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export interface SubNavGroup {
  label?: string;
  items: SubNavGroupItem[];
}

export interface SubNavProps {
  title: string;
  overviewItem?: {
    icon: string;
    label: string;
    isActive?: boolean;
    onClick?: () => void;
  };
  groups?: SubNavGroup[];
  isOpen?: boolean;
  children?: ReactNode;
}

export default function SubNav({
  title,
  overviewItem,
  groups = [],
  isOpen = true,
  children,
}: SubNavProps) {
  return (
    <div
      className={`
        flex flex-col gap-8
        bg-[#1a2433] rounded-xl
        px-2 py-4
        h-full
        transition-all duration-300 ease-out
        ${isOpen ? "w-70 opacity-100" : "w-0 opacity-0 overflow-hidden"}
      `}
    >
      {/* Menu Header */}
      <div className="flex flex-col gap-4 w-full">
        {/* Title */}
        <div className="flex items-center justify-center px-2 w-full">
          <span className="flex-1 font-secondary text-[20px] text-white tracking-[-0.4px]">
            {title}
          </span>
        </div>

        {/* Overview Item */}
        {overviewItem && (
          <SubNavItem
            icon={overviewItem.icon}
            label={overviewItem.label}
            state={overviewItem.isActive ? "active" : "default"}
            darkMode
            onClick={overviewItem.onClick}
          />
        )}
      </div>

      {/* Groups */}
      {groups.map((group, groupIndex) => (
        <div key={groupIndex} className="flex flex-col gap-4 w-full">
          {/* Group Label */}
          {group.label && (
            <div className="flex items-center justify-center pl-2 pr-0 w-full">
              <span className="flex-1 font-secondary text-[10px] text-white/50 tracking-[1px] uppercase">
                {group.label}
              </span>
            </div>
          )}

          {/* Group Items */}
          <div className="flex flex-col gap-2 w-full border-t border-black/30 pt-3">
            {group.items.map((item, itemIndex) => (
              <SubNavItem
                key={itemIndex}
                icon={item.icon}
                label={item.label}
                state={item.isActive ? "active" : "default"}
                darkMode
                onClick={item.onClick}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Custom children */}
      {children}
    </div>
  );
}
