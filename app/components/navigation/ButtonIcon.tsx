"use client";

/**
 * ButtonIcon Component
 * Icon-only button with border, used for navigation arrows and actions.
 */

import Icon from "./Icon";

export type ButtonIconState = "default" | "disabled";

export interface ButtonIconProps {
  state?: ButtonIconState;
  icon?: string;
  onClick?: () => void;
}

export default function ButtonIcon({
  state = "default",
  icon = "keyboard_arrow_right",
  onClick,
}: ButtonIconProps) {
  const isDisabled = state === "disabled";

  return (
    <button
      className={`
        flex items-center p-0.5 rounded-sm
        border border-black/10
        transition-colors
        ${isDisabled ? "cursor-not-allowed" : "cursor-pointer hover:border-black/20"}
      `}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
    >
      <Icon
        name={icon}
        size={28}
        weight="light"
        className={isDisabled ? "text-black/10" : "text-neutral-600"}
      />
    </button>
  );
}
