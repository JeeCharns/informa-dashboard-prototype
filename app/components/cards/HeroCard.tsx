"use client";

/**
 * HeroCard Component
 * Large hero card with background image for featuring an event with countdown.
 */

import Image from "next/image";
import Icon from "../navigation/Icon";
import CardButton from "./CardButton";
import MetadataItem from "./MetadataItem";

export interface HeroCardProps {
  eventName: string;
  daysToGo: number;
  date: string;
  location: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  backgroundImage: string;
  className?: string;
}

export default function HeroCard({
  eventName,
  daysToGo,
  date,
  location,
  buttonLabel = "Prepare for exhibit",
  onButtonClick,
  backgroundImage,
  className = "",
}: HeroCardProps) {
  return (
    <div className={`flex flex-col p-5 rounded-lg h-full relative overflow-hidden ${className}`}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 pointer-events-none rounded-lg">
        <Image
          alt=""
          className="absolute size-full object-cover rounded-lg"
          src={backgroundImage}
          fill
          unoptimized
        />
        <div className="absolute inset-0 bg-black/50 rounded-lg" />
      </div>

      {/* Header */}
      <div className="flex items-center pb-5 border-b border-white/10 w-full relative z-10">
        <div className="flex flex-1 items-center gap-2">
          <Icon name="event_note" size={20} className="text-white-opacity-80" />
          <span className="text-heading-6 text-white-opacity-80">Get prepared</span>
        </div>
        <Icon name="arrow_outward" size={20} className="text-primary-200" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col pt-5 w-full relative z-10">
        {/* Metadata - positioned near top */}
        <div className="flex items-center gap-5">
          <MetadataItem icon="schedule" text={date} mode="dark" />
          <MetadataItem icon="location_on" text={location} mode="dark" />
        </div>

        {/* Spacer to push content to bottom */}
        <div className="flex-1" />

        {/* Countdown & Event Name */}
        <div className="flex flex-col gap-1">
          <span className="text-heading-6 text-primary-200">{daysToGo} days to go</span>
          <span className="text-display-3 text-white">{eventName}</span>
        </div>

        {/* Action Button */}
        <div className="pt-4">
          <CardButton label={buttonLabel} onClick={onButtonClick} placement="onLight" />
        </div>
      </div>
    </div>
  );
}
