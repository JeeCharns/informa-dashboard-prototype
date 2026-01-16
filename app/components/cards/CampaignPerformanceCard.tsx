"use client";

/**
 * CampaignPerformanceCard Component
 * Card displaying campaign performance metrics with delta indicators.
 * Matches Figma design node 2864:53192
 */

import CardHeader from "./CardHeader";

export interface PerformanceMetric {
  label: string;
  value: string | number;
  delta?: string;
  deltaType?: "positive" | "negative";
  deltaLabel?: string;
}

export interface CampaignPerformanceCardProps {
  title?: string;
  icon?: string;
  status?: "success" | "error" | "neutral";
  metrics: PerformanceMetric[];
  className?: string;
}

export default function CampaignPerformanceCard({
  title = "Campaign performance",
  icon = "finance_mode",
  status = "success",
  metrics,
  className = "",
}: CampaignPerformanceCardProps) {
  return (
    <div className={`flex flex-col p-5 rounded-lg bg-white h-full ${className}`}>
      {/* Header */}
      <CardHeader title={title} icon={icon} indicator="pill" indicatorStatus={status} />

      {/* Body */}
      <div className="flex flex-1 flex-col pt-5 w-full justify-end gap-2.5">
        {metrics.map((metric, index) => (
          <div key={index} className="flex flex-col pb-4 border-b border-black-opacity-10">
            <div className="flex items-baseline justify-between w-full">
              {/* Left side: label and delta */}
              <div className="flex flex-col gap-1">
                <span className="text-body-4 text-neutral-600">{metric.label}</span>
                {metric.delta && (
                  <div className="flex items-center gap-1">
                    <span
                      className={`text-body-6 px-1 rounded-sm ${
                        metric.deltaType === "positive"
                          ? "bg-success-100 text-success-600"
                          : "bg-error-100 text-error-600"
                      }`}
                    >
                      {metric.delta}
                    </span>
                    <span className="text-body-6 text-neutral-400">
                      {metric.deltaLabel || "Week-on-week"}
                    </span>
                  </div>
                )}
              </div>
              {/* Right side: value */}
              <span className="text-heading-5 text-neutral-950">{metric.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
