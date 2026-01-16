"use client";

import { DashboardLayout } from "./components/layout";
import {
  HeroCard,
  EventChecklistCard,
  CampaignPerformanceCard,
  AudienceBreakdownCard,
  PerformanceSummaryCard,
  ScheduleCard,
  ActionCard,
} from "./components/cards";

// Sample data matching the Figma design
const checklistItems = [
  {
    id: "1",
    icon: "business",
    title: "Profile completion",
    subtitle: "Complete your profile",
    date: "5 Oct, 2025",
    isCompleted: false,
  },
  {
    id: "2",
    icon: "design_services",
    title: "Submit your stand designs",
    subtitle: "Complete your profile",
    date: "11 Oct, 2025",
    isCompleted: false,
  },
  {
    id: "3",
    icon: "travel",
    title: "Travel & logistics",
    subtitle: "Complete your profile",
    date: "11 Oct, 2025",
    isCompleted: false,
  },
  {
    id: "4",
    icon: "confirmation_number",
    title: "Badge & access",
    subtitle: "Complete your profile",
    date: "8 Nov, 2025",
    isCompleted: false,
  },
  {
    id: "5",
    icon: "assignment",
    title: "Fill in the required forms",
    subtitle: "Complete your profile",
    date: "9 Nov, 2025",
    isCompleted: false,
  },
];

const campaignMetrics = [
  {
    label: "Total qualified leads",
    value: "48",
    delta: "+12%",
    deltaType: "positive" as const,
    deltaLabel: "Week-on-week",
  },
  {
    label: "Leads generated",
    value: "327",
    delta: "+8%",
    deltaType: "positive" as const,
    deltaLabel: "Week-on-week",
  },
  {
    label: "Cost per qualified lead",
    value: "€21.93",
    delta: "+12%",
    deltaType: "negative" as const,
    deltaLabel: "Week-on-week",
  },
];

const audienceTabs = [
  {
    id: "role",
    label: "Role",
    segments: [
      { label: "C-Level / Founders", percentage: 22 },
      { label: "Marketing & Comms", percentage: 18 },
      { label: "R&D / Product", percentage: 16 },
      { label: "Procurement / Buying", percentage: 14 },
      { label: "Other", percentage: 30 },
    ],
  },
  {
    id: "industry",
    label: "Industry",
    segments: [
      { label: "Technology", percentage: 28 },
      { label: "Healthcare", percentage: 22 },
      { label: "Finance", percentage: 18 },
      { label: "Manufacturing", percentage: 15 },
      { label: "Other", percentage: 17 },
    ],
  },
  {
    id: "geography",
    label: "Geography",
    segments: [
      { label: "Middle East", percentage: 35 },
      { label: "Europe", percentage: 25 },
      { label: "Asia Pacific", percentage: 20 },
      { label: "Americas", percentage: 15 },
      { label: "Other", percentage: 5 },
    ],
  },
];

export default function Home() {
  return (
    <DashboardLayout navExpanded={false}>
      <div className="p-6 bg-neutral-25 min-h-screen">
        {/* Bento Grid Layout - 12 columns, 3 rows at 330px each */}
        <div className="grid grid-cols-12 grid-rows-[330px_330px_330px] gap-5">
          {/* Row 1, Cols 1-8: Hero Card (8 cols, 1 row) */}
          <HeroCard
            eventName="WHX Dubai"
            daysToGo={112}
            date="9-12 February 2026"
            location="Dubai Exhibition Centre"
            buttonLabel="Prepare for exhibit"
            backgroundImage="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80"
            className="col-span-8 row-span-1"
          />

          {/* Row 1-2, Cols 9-12: Event Checklist (4 cols, 2 rows) */}
          <EventChecklistCard
            description="Here are the things that you will need complete within the next 2 months"
            items={checklistItems}
            className="col-span-4 row-span-2"
          />

          {/* Row 2, Cols 1-4: Campaign Performance (4 cols) */}
          <CampaignPerformanceCard
            title="Campaign performance"
            status="success"
            metrics={campaignMetrics}
            className="col-span-4 row-span-1"
          />

          {/* Row 2, Cols 5-8: Audience Breakdown (4 cols) */}
          <AudienceBreakdownCard
            title="Audience breakdown"
            tabs={audienceTabs}
            className="col-span-4 row-span-1"
          />

          {/* Row 3: 4 smaller cards (3 cols each) */}
          <PerformanceSummaryCard
            title="Webinar perf."
            icon="finance_mode"
            status="success"
            description="Your webinar exceeded all targets: attendance +25%, engagement +15% and cost per lead 37% below avg."
            stats={[
              { value: "1,940", label: "Total\nregistrations" },
              { value: "48", label: "Total qualified leads" },
            ]}
            className="col-span-3 row-span-1"
          />
          <PerformanceSummaryCard
            title="Banner ad perf."
            icon="finance_mode"
            status="success"
            description="Your banner ad exceeded all targets: attendance +25%, engagement +15% and cost per lead 37% below avg."
            stats={[
              { value: "4,876", label: "Total impressions (unique)" },
              { value: "54.5%", label: "Click through\nrate" },
            ]}
            className="col-span-3 row-span-1"
          />
          <ScheduleCard
            title="Schedule"
            subtitle="Your next meeting"
            meeting={{
              title: "Meeting with Alex Chen, Aurora Partners",
              time: "14:30",
              location: "Networking Zone B, Stand 12.",
            }}
            className="col-span-3 row-span-1"
          />
          <ActionCard
            title="Manage badges"
            icon="confirmation_number"
            highlightPrefix="You have "
            highlightedText="5 free badges"
            description="Explore the venue map to locate sessions, lounges, and meeting zones"
            className="col-span-3 row-span-1"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
