"use client";

/**
 * ActionCard Component
 * Card with icon, title, and optional body content with highlighted text.
 */

import CardHeader from "./CardHeader";

export interface ActionCardProps {
  title: string;
  icon?: string;
  highlightedText?: string;
  highlightPrefix?: string;
  description?: string;
  className?: string;
  onClick?: () => void;
}

export default function ActionCard({
  title,
  icon = "badge",
  highlightedText,
  highlightPrefix,
  description,
  className = "",
  onClick,
}: ActionCardProps) {
  return (
    <div
      className={`flex flex-col p-5 rounded-lg bg-white h-full cursor-pointer hover:bg-neutral-50 transition-colors ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick?.();
        }
      }}
    >
      {/* Header */}
      <CardHeader title={title} icon={icon} indicator="link" />

      {/* Body */}
      <div className="flex flex-1 flex-col pt-5 w-full justify-end">
        {(highlightedText || description) && (
          <div className="flex flex-col gap-1">
            {highlightedText && (
              <p className="text-heading-5 font-medium text-neutral-900">
                {highlightPrefix && <span>{highlightPrefix}</span>}
                <span className="text-primary-600">{highlightedText}</span>
              </p>
            )}
            {description && (
              <p className="text-body-4 text-neutral-600 leading-snug">{description}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
