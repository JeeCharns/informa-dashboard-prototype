"use client";

/**
 * Button Component
 * Reusable button component following the Informa design system.
 *
 * Variants:
 * - primary: Blue filled button (on light) / White filled button (on colour)
 * - secondary: Blue outlined button (on light) / White outlined button (on colour)
 * - tertiary: Light outlined button (on light only)
 * - link: Text-only link style
 */

import { ReactNode, ButtonHTMLAttributes, forwardRef } from "react";
import Icon from "../navigation/Icon";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "link";
export type ButtonSize = "lg" | "md";
export type ButtonPlacement = "onLight" | "onColour";

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Button text label */
  children: ReactNode;
  /** Visual variant */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** Placement context - affects color scheme */
  placement?: ButtonPlacement;
  /** Material icon name for left icon */
  iconLeft?: string;
  /** Material icon name for right icon */
  iconRight?: string;
  /** Additional CSS classes */
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "lg",
      placement = "onLight",
      iconLeft,
      iconRight,
      className = "",
      disabled,
      ...props
    },
    ref,
  ) => {
    // Base styles shared across all variants
    const baseStyles = "inline-flex items-center justify-center text-button-1 transition-colors";

    // Size styles
    const sizeStyles: Record<ButtonSize, string> = {
      lg: "h-10 px-4 gap-1.5 rounded-md",
      md: "h-8 px-3 gap-1 rounded",
    };

    // Get variant styles based on placement
    const getVariantStyles = (): string => {
      if (placement === "onLight") {
        switch (variant) {
          case "primary":
            return "bg-primary-700 text-white-opacity-90 hover:bg-primary-600 active:bg-primary-800 disabled:bg-neutral-200 disabled:text-neutral-400";
          case "secondary":
            return "bg-primary-100 text-primary-800 hover:bg-primary-200 active:bg-primary-300 disabled:bg-neutral-100 disabled:text-neutral-400";
          case "tertiary":
            return "bg-transparent border border-primary-800/30 text-primary-800 hover:bg-primary-50 active:bg-primary-100 disabled:border-neutral-200 disabled:text-neutral-400";
          case "link":
            return "bg-transparent text-primary-600 hover:text-primary-700 active:text-primary-800 disabled:text-neutral-400 !px-0 !h-auto";
        }
      } else {
        // onColour placement
        switch (variant) {
          case "primary":
            return "bg-white text-primary-800 hover:bg-neutral-50 active:bg-neutral-100 disabled:bg-white-opacity-30 disabled:text-white-opacity-50";
          case "secondary":
            return "bg-transparent border border-white/30 text-white-opacity-90 hover:bg-white/10 active:bg-white/20 disabled:border-white-opacity-20 disabled:text-white-opacity-40";
          case "tertiary":
            // Tertiary on colour falls back to secondary styling
            return "bg-transparent border border-white/30 text-white-opacity-90 hover:bg-white/10 active:bg-white/20 disabled:border-white-opacity-20 disabled:text-white-opacity-40";
          case "link":
            return "bg-transparent text-white-opacity-90 hover:text-white active:text-white-opacity-80 disabled:text-white-opacity-40 !px-0 !h-auto";
        }
      }
    };

    // Get icon color based on variant and placement
    const getIconColor = (): string => {
      if (disabled) {
        return "text-current";
      }

      if (placement === "onLight") {
        switch (variant) {
          case "primary":
            return "text-white";
          case "secondary":
          case "tertiary":
            return "text-primary-800";
          case "link":
            return "text-primary-600";
        }
      } else {
        switch (variant) {
          case "primary":
            return "text-primary-800";
          case "secondary":
          case "tertiary":
          case "link":
            return "text-white-opacity-90";
        }
      }
    };

    const iconSize = size === "lg" ? 20 : 18;

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${sizeStyles[size]} ${getVariantStyles()} ${className}`}
        disabled={disabled}
        {...props}
      >
        {iconLeft && <Icon name={iconLeft} size={iconSize} className={getIconColor()} />}
        {children}
        {iconRight && <Icon name={iconRight} size={iconSize} className={getIconColor()} />}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
