"use client";

/**
 * UtilityBar Component
 * Top navigation bar with logo, search area, notifications, and user account.
 */

import Image from "next/image";
import Logo from "./Logo";
import MenuItem from "./MenuItem";

export interface UtilityBarProps {
  userName?: string;
  userAvatarUrl?: string;
  hasNotifications?: boolean;
  onNotificationsClick?: () => void;
  onAccountClick?: () => void;
}

export default function UtilityBar({
  userName = "Olivia",
  userAvatarUrl,
  hasNotifications = true,
  onNotificationsClick,
  onAccountClick,
}: UtilityBarProps) {
  return (
    <div className="flex items-center justify-between h-12 px-6 py-2.5 w-full">
      {/* Logo */}
      <Logo brand="myInforma" />

      {/* Search area placeholder */}
      <div className="flex-1 max-w-xl mx-auto" />

      {/* Action items */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative">
          <MenuItem icon="notifications" size="md" onClick={onNotificationsClick} />
          {hasNotifications && (
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-error-600 rounded-full pointer-events-none" />
          )}
        </div>

        {/* Account */}
        <button className="flex items-center gap-1.5 cursor-pointer" onClick={onAccountClick}>
          <div className="relative size-6 rounded-full overflow-hidden">
            {userAvatarUrl ? (
              <Image src={userAvatarUrl} alt={userName} fill className="object-cover" />
            ) : (
              <div className="w-full h-full bg-neutral-600 flex items-center justify-center">
                <span className="text-body-7 font-semibold text-white">{userName.charAt(0)}</span>
              </div>
            )}
          </div>
          <span className="text-body-6 text-white/70">Welcome {userName}</span>
        </button>
      </div>
    </div>
  );
}
