"use client";

/**
 * EventChecklistCard Component
 * Card displaying a checklist of tasks to complete for an event.
 */

import Icon from "../navigation/Icon";
import CardHeader from "./CardHeader";

export interface ChecklistItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  date: string;
  isCompleted?: boolean;
}

export interface EventChecklistCardProps {
  title?: string;
  description: string;
  items: ChecklistItem[];
  className?: string;
}

export default function EventChecklistCard({
  title = "Event checklist",
  description,
  items,
  className = "",
}: EventChecklistCardProps) {
  return (
    <div className={`flex flex-col p-5 rounded-lg bg-white h-full ${className}`}>
      {/* Header */}
      <CardHeader title={title} icon="event_note" indicator="link" />

      {/* Body */}
      <div className="flex flex-1 flex-col pt-5 w-full gap-2.5 min-h-0">
        {/* Description */}
        <p className="text-heading-6 text-primary-600 leading-snug">{description}</p>

        {/* Checklist Items - scrollable */}
        <div className="flex flex-col gap-4 flex-1 overflow-y-auto min-h-0">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-2 pb-4 border-b border-black/10 last:border-b-0"
            >
              {/* Icon */}
              <Icon
                name={item.icon}
                size={20}
                className={item.isCompleted ? "text-success-600" : "text-error-600"}
              />

              {/* Content */}
              <div className="flex flex-1 flex-col gap-1 min-w-0">
                <div className="flex items-start justify-between w-full">
                  <span className="text-body-5 text-neutral-800">{item.title}</span>
                  <span className="text-body-5 text-neutral-500 text-right shrink-0">
                    {item.date}
                  </span>
                </div>
                <span className="text-body-6 text-neutral-500">{item.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
