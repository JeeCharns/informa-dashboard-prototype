"use client";

/**
 * SideMenu Component
 * Main sidebar navigation with primary and secondary menu sections.
 * Supports compact (icon-only) and expanded (icon + text) variants.
 * Expands on hover to reveal labels.
 * Supports secondary navigation panels for workspace items.
 */

import { useState, useRef, useEffect } from "react";
import MenuItem from "./MenuItem";
import AccountMenu, { type AccountInfo } from "./AccountMenu";
import type { SubNavGroup } from "./SubNav";

export interface SubNavConfig {
  title: string;
  overviewItem?: {
    icon: string;
    label: string;
    isActive?: boolean;
  };
  groups?: SubNavGroup[];
}

export interface MenuItemConfig {
  icon: string;
  label: string;
  isActive?: boolean;
  subNav?: SubNavConfig;
}

export interface SideMenuProps {
  showLabels?: boolean;
  companyName?: string;
  primaryItems?: MenuItemConfig[];
  secondaryItems?: MenuItemConfig[];
  bottomItems?: MenuItemConfig[];
  activeItemIndex?: number | null;
  onItemClick?: (item: MenuItemConfig, index: number) => void;
  /** Hide the right border when secondary nav is open */
  hideRightBorder?: boolean;
  /** Current account info for account menu */
  currentAccount?: AccountInfo;
  /** List of other accounts for switching */
  accounts?: AccountInfo[];
}

const defaultPrimaryItems: MenuItemConfig[] = [
  { icon: "home", label: "Home", isActive: true },
  {
    icon: "confirmation_number",
    label: "Attend",
    subNav: {
      title: "Event planner",
      overviewItem: { icon: "control_camera", label: "Overview", isActive: true },
      groups: [
        {
          label: "Upcoming Events",
          items: [
            { icon: "keyboard_arrow_down", label: "SuperReturn Berlin, 2025" },
            { icon: "today", label: "My Schedule" },
            { icon: "travel", label: "Travel & Accommodation" },
            { icon: "confirmation_number", label: "Manage my tickets" },
            { icon: "help", label: "Support" },
          ],
        },
      ],
    },
  },
  { icon: "storefront", label: "Exhibit" },
  { icon: "campaign", label: "Campaign" },
];

const defaultSecondaryItems: MenuItemConfig[] = [
  { icon: "monitoring", label: "Measure" },
  { icon: "handshake", label: "Leads" },
  { icon: "database_search", label: "Directory" },
  { icon: "featured_play_list", label: "Content" },
  { icon: "account_circle", label: "Profile" },
  { icon: "settings", label: "Admin" },
];

const defaultBottomItems: MenuItemConfig[] = [
  { icon: "shopping_basket", label: "Cart" },
  { icon: "help", label: "Help" },
];

const defaultCurrentAccount: AccountInfo = {
  name: "Albatross",
  domain: "albatross.informa.com",
  color: "orange",
};

const defaultAccounts: AccountInfo[] = [
  { name: "Bridgewell", domain: "bridgewell.informa.com", color: "purple" },
  { name: "Clarion", domain: "clarion.informa.com", color: "green" },
];

export default function SideMenu({
  showLabels = false,
  companyName = "Acme Corp",
  primaryItems = defaultPrimaryItems,
  secondaryItems = defaultSecondaryItems,
  bottomItems = defaultBottomItems,
  activeItemIndex,
  onItemClick,
  hideRightBorder = false,
  currentAccount = defaultCurrentAccount,
  accounts = defaultAccounts,
}: SideMenuProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLButtonElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node) &&
        avatarRef.current &&
        !avatarRef.current.contains(event.target as Node)
      ) {
        setIsAccountMenuOpen(false);
      }
    }

    if (isAccountMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAccountMenuOpen]);

  const handleAvatarClick = () => {
    setIsAccountMenuOpen(!isAccountMenuOpen);
  };

  // Show labels when explicitly set or when hovered
  const shouldShowLabels = showLabels || isHovered;

  const renderMenuItem = (item: MenuItemConfig, index: number, showText: boolean = true) => {
    const isActive = activeItemIndex !== undefined ? activeItemIndex === index : item.isActive;

    return (
      <MenuItem
        key={`${item.icon}-${index}`}
        icon={item.icon}
        label={item.label}
        state={isActive ? "active" : "default"}
        showText={shouldShowLabels && showText}
        size="md"
        onClick={() => onItemClick?.(item, index)}
      />
    );
  };

  return (
    <div
      className={`
        flex flex-col justify-between h-full
        pt-2 pb-4 px-2
        transition-all duration-200 ease-out
        ${shouldShowLabels ? "w-18" : "w-14"}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top menu section */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 items-center w-full">
          {/* Company avatar */}
          {companyName && (
            <div className="relative">
              <button
                ref={avatarRef}
                onClick={handleAvatarClick}
                className="flex items-center justify-center size-8 rounded-sm bg-[#ecae00] cursor-pointer hover:ring-2 hover:ring-white/20 transition-all"
              >
                <span className="font-secondary text-xl text-black tracking-tight leading-none">
                  {currentAccount.name.charAt(0).toUpperCase()}
                </span>
              </button>

              {/* Account Menu Popup */}
              {isAccountMenuOpen && (
                <div ref={accountMenuRef} className="absolute left-full top-0 ml-2 z-50">
                  <AccountMenu
                    state="switch-accounts"
                    darkMode={true}
                    currentAccount={currentAccount}
                    accounts={accounts}
                    onSwitchAccount={() => setIsAccountMenuOpen(false)}
                    onBack={() => setIsAccountMenuOpen(false)}
                    onLogout={() => setIsAccountMenuOpen(false)}
                    onAddAccount={() => {}}
                    onInvitePeople={() => {}}
                  />
                </div>
              )}
            </div>
          )}

          {/* Primary content */}
          <div className={`flex flex-col items-center ${shouldShowLabels ? "gap-4" : "gap-1"}`}>
            {primaryItems.map((item, index) => renderMenuItem(item, index))}
          </div>

          {/* Secondary content */}
          <div className={`flex flex-col items-center ${shouldShowLabels ? "gap-4" : "gap-1"}`}>
            {secondaryItems.map((item, index) => renderMenuItem(item, primaryItems.length + index))}
          </div>
        </div>
      </div>

      {/* Bottom menu section - no labels */}
      <div className="flex flex-col gap-1 items-center">
        {bottomItems.map((item, index) => (
          <MenuItem
            key={`bottom-${item.icon}-${index}`}
            icon={item.icon}
            label={item.label}
            state="default"
            showText={false}
            size="md"
          />
        ))}
      </div>
    </div>
  );
}
