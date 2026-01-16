/**
 * Logo Component
 * Informa brand logo with default and myInforma variants.
 */

import Image from "next/image";

export type LogoBrand = "default" | "myInforma";

export interface LogoProps {
  brand?: LogoBrand;
  className?: string;
}

// Dots SVG - shared between both variants (defined outside component to avoid recreation)
function DotsIcon() {
  return (
    <svg
      width="19"
      height="9"
      viewBox="0 0 19 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <circle cx="2" cy="4.5" r="2" fill="currentColor" />
      <circle cx="9.5" cy="4.5" r="2" fill="currentColor" />
      <circle cx="17" cy="4.5" r="2" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ brand = "default", className = "" }: LogoProps) {
  if (brand === "myInforma") {
    return (
      <div className={`flex items-center ${className}`}>
        <Image
          src="/MyInformaLogo.png"
          alt="myInforma"
          width={80}
          height={16}
          className="h-4 w-auto"
        />
      </div>
    );
  }

  // Default Informa logo
  return (
    <div className={`flex items-end gap-1.5 h-3 ${className}`}>
      <svg
        width="57"
        height="12"
        viewBox="0 0 57 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        <path
          d="M0 11.632V0H2.4V11.632H0ZM4.8 11.632V3.2H7.2V4.4C7.6 3.6 8.4 3 9.6 3C11.2 3 12.4 4.2 12.4 6V11.632H10V6.4C10 5.6 9.6 5 8.8 5C8 5 7.2 5.6 7.2 6.4V11.632H4.8ZM14.4 11.632V3.2H16.8V4.4C17.2 3.6 18 3 19.2 3V5.2C18 5.2 16.8 5.6 16.8 7.2V11.632H14.4ZM20.8 11.632V3.2H23.2V11.632H20.8ZM20.8 2V0H23.2V2H20.8ZM25.6 11.632V3.2H28V4.4C28.4 3.6 29.6 3 30.8 3C32.4 3 33.6 3.8 34 4.8C34.4 3.8 35.6 3 37.2 3C38.8 3 40 4.2 40 6V11.632H37.6V6.4C37.6 5.6 37.2 5 36.4 5C35.6 5 35.2 5.6 35.2 6.4V11.632H32.8V6.4C32.8 5.6 32.4 5 31.6 5C30.8 5 30 5.6 30 6.4V11.632H27.6H25.6ZM42.4 11.632V3.2H44.8V4.4C45.2 3.6 46 3 47.6 3C49.6 3 51.2 4.4 51.2 7.2C51.2 10 49.6 11.8 47.6 11.8C46 11.8 45.2 11.2 44.8 10.4V14.4H42.4V11.632ZM47.2 9.6C48.4 9.6 48.8 8.8 48.8 7.2C48.8 5.6 48.4 4.8 47.2 4.8C46 4.8 44.8 5.6 44.8 7.2C44.8 8.8 46 9.6 47.2 9.6ZM53.6 11.632V3.2H56V4.4C56.4 3.6 57.2 3 57 3V5.2C55.8 5.2 54.6 5.6 54.6 7.2V11.632H53.6Z"
          fill="currentColor"
        />
      </svg>
      <span className="text-white">
        <DotsIcon />
      </span>
    </div>
  );
}
