"use client";

/**
 * PerformanceSummaryCard Component
 * Compact card showing performance summary with status indicator and stats.
 */

import CardHeader from "./CardHeader";

export interface PerformanceStat {
  value: string;
  label: string;
}

export interface PerformanceSummaryCardProps {
  title: string;
  icon?: string;
  status?: "success" | "error" | "neutral";
  description: string;
  stats?: PerformanceStat[];
  className?: string;
}

export default function PerformanceSummaryCard({
  title,
  icon = "finance_mode",
  status = "success",
  description,
  stats,
  className = "",
}: PerformanceSummaryCardProps) {
  return (
    <div className={`flex flex-col gap-5 p-5 rounded-lg bg-white h-full ${className}`}>
      {/* Header */}
      <CardHeader title={title} icon={icon} indicator="pill" indicatorStatus={status} />

      {/* Description */}
      <p className="text-heading-6 font-medium text-neutral-500 leading-snug">{description}</p>

      {/* Stats */}
      {stats && stats.length > 0 && (
        <div className="flex flex-1 flex-col justify-end pt-5">
          <div className="flex gap-4 w-full">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-1 flex-col gap-1">
                <span className="text-heading-5 font-medium text-neutral-900">{stat.value}</span>
                <span className="text-body-6 text-neutral-600">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
