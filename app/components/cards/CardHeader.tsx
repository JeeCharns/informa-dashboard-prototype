"use client";

/**
 * CardHeader Component
 * Header section for cards with icon, title, and optional indicator (pill, value, or link icon).
 */

import Icon from "../navigation/Icon";

export type CardHeaderIndicator = "none" | "pill" | "value" | "link";
export type CardHeaderMode = "light" | "dark";

export interface CardHeaderProps {
  title: string;
  icon?: string;
  indicator?: CardHeaderIndicator;
  indicatorValue?: string;
  indicatorStatus?: "success" | "error" | "neutral";
  mode?: CardHeaderMode;
  className?: string;
}

export default function CardHeader({
  title,
  icon,
  indicator = "link",
  indicatorValue,
  indicatorStatus = "success",
  mode = "light",
  className = "",
}: CardHeaderProps) {
  const isLight = mode === "light";

  const titleColorClass = isLight ? "text-neutral-600" : "text-white-opacity-80";

  const iconColorClass = isLight ? "text-neutral-600" : "text-white-opacity-80";

  const linkIconColorClass = isLight ? "text-primary-600" : "text-primary-200";

  const borderColorClass = isLight ? "border-black-opacity-10" : "border-black-opacity-20";

  const statusStyles = {
    success: {
      bg: "bg-success-100",
      text: "text-success-600",
    },
    error: {
      bg: "bg-error-100",
      text: "text-error-600",
    },
    neutral: {
      bg: "bg-primary-100",
      text: "text-primary-600",
    },
  };

  return (
    <div className={`flex items-center pb-5 border-b ${borderColorClass} w-full ${className}`}>
      {/* Title section */}
      <div className="flex flex-1 items-center gap-2">
        {icon && <Icon name={icon} size={20} className={iconColorClass} />}
        <span className={`text-heading-6 ${titleColorClass}`}>{title}</span>
      </div>

      {/* Indicator section */}
      {indicator === "link" && (
        <Icon name="arrow_outward" size={20} className={linkIconColorClass} />
      )}

      {indicator === "pill" && (
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center justify-center px-1 pb-0.5 rounded-md ${statusStyles[indicatorStatus].bg}`}
          >
            <span className={`text-body-6 ${statusStyles[indicatorStatus].text}`}>
              {indicatorStatus === "success"
                ? "Good"
                : indicatorStatus === "error"
                  ? "Below"
                  : "Average"}
            </span>
          </div>
          <Icon name="arrow_outward" size={20} className={linkIconColorClass} />
        </div>
      )}

      {indicator === "value" && indicatorValue && (
        <span
          className={`text-heading-4 ${isLight ? "text-primary-600" : "text-white-opacity-90"}`}
        >
          {indicatorValue}
        </span>
      )}
    </div>
  );
}
