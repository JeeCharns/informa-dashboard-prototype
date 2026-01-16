"use client";

/**
 * DashboardLayout Component
 * Main application layout with utility bar at top and side menu.
 * Supports collapsed (icon-only) and expanded navigation states.
 * Includes smooth secondary navigation panel transitions for workspace items.
 */

import { ReactNode, useState, useCallback } from "react";
import { UtilityBar, SideMenu, SubNav, Icon } from "../navigation";
import type { UtilityBarProps } from "../navigation/UtilityBar";
import type { SideMenuProps, MenuItemConfig, SubNavConfig } from "../navigation/SideMenu";

export interface DashboardLayoutProps {
  children: ReactNode;
  navExpanded?: boolean;
  companyName?: string;
  utilityBarProps?: Omit<UtilityBarProps, "className">;
  sideMenuProps?: Omit<
    SideMenuProps,
    "showLabels" | "companyName" | "onItemClick" | "activeItemIndex" | "hideRightBorder"
  >;
  showAskElysia?: boolean;
  onAskElysiaClick?: () => void;
  /** Callback when a workspace with subnav is selected */
  onWorkspaceChange?: (config: SubNavConfig | null, item: MenuItemConfig) => void;
}

export default function DashboardLayout({
  children,
  navExpanded = false,
  companyName = "Acme Corp",
  utilityBarProps,
  sideMenuProps,
  showAskElysia = true,
  onAskElysiaClick,
  onWorkspaceChange,
}: DashboardLayoutProps) {
  const [activeSubNav, setActiveSubNav] = useState<SubNavConfig | null>(null);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const handleItemClick = useCallback(
    (item: MenuItemConfig, index: number) => {
      // If clicking the same item, toggle the subnav
      if (activeItemIndex === index && activeSubNav) {
        setActiveSubNav(null);
        setActiveItemIndex(null);
        onWorkspaceChange?.(null, item);
        return;
      }

      // Set the active item
      setActiveItemIndex(index);

      // If the item has a subnav config, open it
      if (item.subNav) {
        setActiveSubNav(item.subNav);
        onWorkspaceChange?.(item.subNav, item);
      } else {
        // Close any open subnav when selecting an item without subnav
        setActiveSubNav(null);
        onWorkspaceChange?.(null, item);
      }
    },
    [activeItemIndex, activeSubNav, onWorkspaceChange],
  );

  return (
    <div className="flex flex-col h-screen bg-[#0f1624]">
      {/* Utility Bar - fixed at top */}
      <header className="shrink-0">
        <UtilityBar {...utilityBarProps} />
      </header>

      {/* Main content area */}
      <div className="flex flex-1 min-h-0 gap-2">
        {/* Side Menu */}
        <aside className="shrink-0">
          <SideMenu
            showLabels={navExpanded}
            companyName={companyName}
            activeItemIndex={activeItemIndex}
            onItemClick={handleItemClick}
            hideRightBorder={!!activeSubNav}
            {...sideMenuProps}
          />
        </aside>

        {/* Secondary Navigation Panel - slides in smoothly */}
        <div
          className={`
            shrink-0 overflow-hidden
            transition-all duration-300 ease-out
            ${activeSubNav ? "w-70" : "w-0"}
          `}
        >
          {activeSubNav && (
            <SubNav
              title={activeSubNav.title}
              overviewItem={activeSubNav.overviewItem}
              groups={activeSubNav.groups}
              isOpen={!!activeSubNav}
            />
          )}
        </div>

        {/* Canvas / Main Content */}
        <main className="flex-1 bg-white rounded-tl-xl overflow-auto relative">
          {children}

          {/* Ask Elysia floating button */}
          {showAskElysia && (
            <button
              onClick={onAskElysiaClick}
              className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-2.5 bg-[#0f1624] text-white rounded-full shadow-lg hover:bg-[#1a2435] transition-colors cursor-pointer"
            >
              <Icon name="auto_awesome" size={20} className="text-saffron-400" />
              <span className="text-body-5 font-medium">Ask Elysia</span>
            </button>
          )}
        </main>
      </div>
    </div>
  );
}
