"use client";

/**
 * AudienceBreakdownCard Component
 * Card displaying audience breakdown with tabs and table data.
 */

import { useState } from "react";
import Icon from "../navigation/Icon";

export interface AudienceSegment {
  label: string;
  percentage: number;
}

export interface AudienceTab {
  id: string;
  label: string;
  segments: AudienceSegment[];
}

export interface AudienceBreakdownCardProps {
  title?: string;
  tabs: AudienceTab[];
  className?: string;
}

export default function AudienceBreakdownCard({
  title = "Audience breakdown",
  tabs,
  className = "",
}: AudienceBreakdownCardProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || "");

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className={`flex flex-col p-5 rounded-lg bg-white h-full ${className}`}>
      {/* Header */}
      <div className="flex items-center pb-4 border-b border-black/10 w-full">
        <div className="flex flex-1 items-center gap-2 text-neutral-600">
          <Icon name="finance_mode" size={20} className="text-neutral-600" />
          <span className="text-heading-6">{title}</span>
        </div>
        <Icon name="arrow_outward" size={20} className="text-primary-600" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 pt-4 w-full">
        {/* Tab Pills */}
        <div className="flex items-start gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-2 pt-px pb-0.75 rounded-full text-body-6 transition-colors ${
                activeTab === tab.id
                  ? "bg-primary-100 text-primary-600"
                  : "border border-black/10 text-neutral-500 hover:bg-neutral-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="flex flex-col gap-2 w-full mt-auto">
          {/* Table Header */}
          <div className="flex items-baseline justify-between pb-2 border-b border-black/10">
            <span className="text-body-6 text-neutral-400">Segment</span>
            <span className="text-body-6 text-neutral-400">% of Audience</span>
          </div>

          {/* Table Rows */}
          {activeTabData?.segments.map((segment, index) => (
            <div
              key={index}
              className="flex items-baseline justify-between pb-2 border-b border-black/10"
            >
              <span className="text-body-6 text-neutral-600">{segment.label}</span>
              <span className="text-body-6 text-neutral-900">{segment.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
