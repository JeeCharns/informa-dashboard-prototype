"use client";

/**
 * AccountMenu Component
 * Dropdown menu for account management, including profile info, switching accounts, and logout.
 * Supports both light and dark mode variants.
 */

import Image from "next/image";
import Icon from "./Icon";
import SubNavItem from "./SubNavItem";

export type AccountMenuState = "default" | "switch-accounts";

export interface AccountInfo {
  name: string;
  domain: string;
  avatarUrl?: string;
  color?: string;
}

export interface AccountMenuProps {
  state?: AccountMenuState;
  darkMode?: boolean;
  currentAccount: AccountInfo;
  accounts?: AccountInfo[];
  onInvitePeople?: () => void;
  onSwitchAccount?: (account: AccountInfo) => void;
  onAddAccount?: () => void;
  onLogout?: () => void;
  onBack?: () => void;
}

// AccountCard component defined outside to avoid recreation during render
interface AccountCardProps {
  account: AccountInfo;
  isSelected?: boolean;
  textPrimary: string;
  textSecondary: string;
  bgColorClass: string;
  onClick?: () => void;
}

function AccountCard({
  account,
  isSelected = false,
  textPrimary,
  textSecondary,
  bgColorClass,
  onClick,
}: AccountCardProps) {
  return (
    <div
      className={`relative flex items-start gap-2 p-2 rounded-md cursor-pointer ${bgColorClass}`}
      onClick={onClick}
    >
      <div className="relative size-10 rounded-lg overflow-hidden shrink-0">
        {account.avatarUrl ? (
          <Image src={account.avatarUrl} alt={account.name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-neutral-300 flex items-center justify-center">
            <span className="text-body-5 font-semibold text-neutral-600">
              {account.name.charAt(0)}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-col justify-center min-h-10">
        <span className={`text-body-5 ${textPrimary}`}>{account.name}</span>
        <span className={`text-body-6 ${textSecondary}`}>{account.domain}</span>
      </div>
      {isSelected && (
        <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary-600 rounded-full p-0">
          <Icon name="check" size={16} className="text-white" />
        </div>
      )}
    </div>
  );
}

export default function AccountMenu({
  state = "default",
  darkMode = false,
  currentAccount,
  accounts = [],
  onInvitePeople,
  onSwitchAccount,
  onAddAccount,
  onLogout,
  onBack,
}: AccountMenuProps) {
  const isSwitchAccounts = state === "switch-accounts";

  const containerBg = darkMode ? "bg-neutral-900" : "bg-white";

  const textPrimary = darkMode ? "text-white/90" : "text-neutral-800";
  const textSecondary = darkMode ? "text-white/70" : "text-neutral-600";
  const textPlaceholder = darkMode ? "text-white/40" : "text-neutral-400";

  const getAccountBgColor = (color?: string) => {
    if (!color) return darkMode ? "bg-saffron-500/15" : "bg-saffron-50";
    const colorMap: Record<string, string> = {
      orange: darkMode ? "bg-saffron-500/15" : "bg-[#fcf3e1]",
      purple: darkMode ? "bg-lavender-500/15" : "bg-[#f1e1fc]",
      green: darkMode ? "bg-success-400/15" : "bg-[#e1fced]",
    };
    return colorMap[color] || (darkMode ? "bg-saffron-500/15" : "bg-[#fcf3e1]");
  };

  return (
    <div
      className={`flex flex-col gap-4 p-2 w-64 rounded-xl border border-black/10 shadow-lg ${containerBg}`}
    >
      {/* Header */}
      {isSwitchAccounts ? (
        <div className="flex items-center pt-2">
          <button onClick={onBack} className="cursor-pointer">
            <Icon name="keyboard_arrow_left" size={20} className={textSecondary} />
          </button>
          <span className={`flex-1 text-center font-secondary text-body-xs ${textPlaceholder}`}>
            Switch Accounts
          </span>
          <div className="w-5 opacity-0">
            <Icon name="swap_horiz" size={20} />
          </div>
        </div>
      ) : (
        <AccountCard
          account={currentAccount}
          textPrimary={textPrimary}
          textSecondary={textSecondary}
          bgColorClass={getAccountBgColor(currentAccount.color)}
        />
      )}

      {/* Default state content */}
      {!isSwitchAccounts && (
        <>
          <SubNavItem
            icon="group_add"
            label={`Invite people to ${currentAccount.name}`}
            darkMode={darkMode}
            showIcon={true}
            onClick={onInvitePeople}
          />

          <div className="h-px bg-black/10" />

          <SubNavItem
            icon="swap_horiz"
            label="Switch Account"
            darkMode={darkMode}
            showIcon={true}
            showArrowRight={true}
            onClick={() => onSwitchAccount?.(currentAccount)}
          />

          <div className="h-px bg-black/10" />

          <SubNavItem
            icon="logout"
            label="Log out"
            darkMode={darkMode}
            showIcon={true}
            onClick={onLogout}
          />
        </>
      )}

      {/* Switch accounts state content */}
      {isSwitchAccounts && (
        <>
          {/* Account list */}
          <div className="flex flex-col gap-2">
            {[currentAccount, ...accounts].map((account, index) => (
              <AccountCard
                key={account.domain}
                account={account}
                isSelected={index === 0}
                textPrimary={textPrimary}
                textSecondary={textSecondary}
                bgColorClass={getAccountBgColor(account.color)}
                onClick={() => onSwitchAccount?.(account)}
              />
            ))}
          </div>

          <SubNavItem
            icon="add"
            label="Add an Account"
            darkMode={darkMode}
            showIcon={true}
            showArrowRight={true}
            onClick={onAddAccount}
          />
        </>
      )}
    </div>
  );
}
