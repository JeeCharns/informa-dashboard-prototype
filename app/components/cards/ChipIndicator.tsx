"use client";

/**
 * ChipIndicator Component
 * Small pill/chip component for status indicators.
 */

export type ChipIndicatorStatus = "success" | "error" | "neutral";
export type ChipIndicatorSize = "small" | "large";

export interface ChipIndicatorProps {
  status?: ChipIndicatorStatus;
  size?: ChipIndicatorSize;
  label?: string;
  className?: string;
}

export default function ChipIndicator({
  status = "success",
  size = "small",
  label,
  className = "",
}: ChipIndicatorProps) {
  const statusStyles: Record<ChipIndicatorStatus, { bg: string; text: string }> = {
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

  const defaultLabels: Record<ChipIndicatorStatus, string> = {
    success: "Good",
    error: "Below",
    neutral: "Average",
  };

  const sizeStyles: Record<ChipIndicatorSize, string> = {
    small: "px-1 pb-0.5",
    large: "px-2 py-1",
  };

  const displayLabel = label || defaultLabels[status];

  return (
    <div
      className={`flex items-center justify-center rounded-md ${statusStyles[status].bg} ${sizeStyles[size]} ${className}`}
    >
      <span className={`text-body-6 ${statusStyles[status].text}`}>{displayLabel}</span>
    </div>
  );
}
