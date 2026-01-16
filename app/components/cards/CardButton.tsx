"use client";

/**
 * CardButton Component
 * Button component for card actions with icon support.
 * This is a wrapper around the base Button component with card-specific defaults.
 */

import Button, { ButtonVariant, ButtonSize, ButtonPlacement } from "../ui/Button";

export type CardButtonVariant = "primary" | "secondary" | "outline";

export interface CardButtonProps {
  label: string;
  icon?: string;
  iconPosition?: "left" | "right";
  variant?: CardButtonVariant;
  size?: ButtonSize;
  placement?: ButtonPlacement;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

// Map CardButton variants to Button variants
const variantMap: Record<CardButtonVariant, ButtonVariant> = {
  primary: "primary",
  secondary: "secondary",
  outline: "tertiary",
};

export default function CardButton({
  label,
  icon,
  iconPosition = "left",
  variant = "primary",
  size = "lg",
  placement = "onLight",
  onClick,
  className = "",
  disabled,
}: CardButtonProps) {
  return (
    <Button
      variant={variantMap[variant]}
      size={size}
      placement={placement}
      iconLeft={iconPosition === "left" ? icon : undefined}
      iconRight={iconPosition === "right" ? icon : undefined}
      onClick={onClick}
      className={className}
      disabled={disabled}
    >
      {label}
    </Button>
  );
}
