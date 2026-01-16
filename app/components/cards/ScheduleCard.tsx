"use client";

/**
 * ScheduleCard Component
 * Card showing upcoming meeting/schedule information.
 */

import CardHeader from "./CardHeader";
import MetadataItem from "./MetadataItem";

export interface Meeting {
  title: string;
  time?: string;
  location?: string;
}

export interface ScheduleCardProps {
  title?: string;
  subtitle?: string;
  meeting?: Meeting;
  className?: string;
}

export default function ScheduleCard({
  title = "Schedule",
  subtitle = "Your next meeting",
  meeting,
  className = "",
}: ScheduleCardProps) {
  return (
    <div className={`flex flex-col p-5 rounded-lg bg-white h-full ${className}`}>
      {/* Header */}
      <CardHeader title={title} icon="event_note" indicator="link" />

      {/* Body */}
      <div className="flex flex-1 flex-col pt-5 w-full justify-between">
        {/* Subtitle */}
        <span className="text-heading-6 font-medium text-primary-600">{subtitle}</span>

        {meeting && (
          <div className="flex flex-col gap-4">
            {/* Meeting Title */}
            <span className="text-heading-5 font-medium text-neutral-800 leading-snug">
              {meeting.title}
            </span>

            {/* Metadata */}
            {(meeting.time || meeting.location) && (
              <div className="flex items-center gap-4 flex-wrap">
                {meeting.time && <MetadataItem icon="schedule" text={meeting.time} />}
                {meeting.location && <MetadataItem icon="location_on" text={meeting.location} />}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
