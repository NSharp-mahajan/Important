import React from "react";

interface DoodleProps {
  className?: string;
  size?: number;
}

export function StarDoodle({ className, size = 32 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3L23.9 14.2L35.6 15.1L26.4 22.7L29.3 34.2L20 27.9L10.7 34.2L13.6 22.7L4.4 15.1L16.1 14.2L20 3Z"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleDoodle({ className, size = 26 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 3C16.8 11.2 20.8 15.2 29 16C20.8 16.8 16.8 20.8 16 29C15.2 20.8 11.2 16.8 3 16C11.2 15.2 15.2 11.2 16 3Z"
        fill="#FDE4D2"
        stroke="#2A2521"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CameraDoodle({ className, size = 48 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="12"
        width="48"
        height="31"
        rx="7"
        fill="#EBE5F5"
        stroke="#2A2521"
        strokeWidth="2.3"
      />
      <path
        d="M17 12L20.5 6H35.5L39 12"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle
        cx="28"
        cy="27.5"
        r="9"
        fill="#FFFDF7"
        stroke="#2A2521"
        strokeWidth="2.3"
      />
      <circle cx="28" cy="27.5" r="4.5" fill="#FDE4D2" stroke="#2A2521" strokeWidth="1.8" />
      <circle cx="43" cy="19" r="2.3" fill="#2A2521" />
    </svg>
  );
}

export function CoffeeCupDoodle({ className, size = 44 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 12C15 9 18 7 17 4M25 11C24 8 27 6 26 3M34 12C33 9 36 7 35 4"
        stroke="#7D7267"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 18H38V33C38 40 32.5 45 24 45C15.5 45 10 40 10 33V18Z"
        fill="#FDE4D2"
        stroke="#2A2521"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M38 22H42.5C45 22 47 24 47 26.5C47 29.5 44.5 32 41.5 32H38"
        stroke="#2A2521"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M16 28C18 30 22 30 24 28" stroke="#2A2521" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="19" cy="24" r="1.4" fill="#2A2521" />
      <circle cx="29" cy="24" r="1.4" fill="#2A2521" />
    </svg>
  );
}

export function BooksDoodle({ className, size = 48 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8"
        y="30"
        width="38"
        height="13"
        rx="3"
        fill="#DCEADF"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <rect
        x="12"
        y="17"
        width="36"
        height="13"
        rx="3"
        fill="#EBE5F5"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <rect
        x="9"
        y="6"
        width="34"
        height="11"
        rx="3"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <line x1="16" y1="6" x2="16" y2="17" stroke="#2A2521" strokeWidth="2" />
      <line x1="20" y1="17" x2="20" y2="30" stroke="#2A2521" strokeWidth="2" />
      <line x1="15" y1="30" x2="15" y2="43" stroke="#2A2521" strokeWidth="2" />
    </svg>
  );
}

export function NoodleBowlDoodle({ className, size = 48 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <line x1="22" y1="8" x2="46" y2="18" stroke="#2A2521" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="26" y1="5" x2="48" y2="13" stroke="#2A2521" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M12 24C14 19 18 19 20 24C22 19 26 19 28 24C30 19 34 19 36 24"
        stroke="#D4882A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M8 24H46C45 36 37 44 27 44C17 44 9 36 8 24Z"
        fill="#FDE4D2"
        stroke="#2A2521"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <rect x="19" y="44" width="16" height="4" rx="2" fill="#FFF2BE" stroke="#2A2521" strokeWidth="2" />
    </svg>
  );
}

export function SmileyDoodle({ className, size = 42 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="19"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.3"
      />
      <path d="M15.5 19C16.5 17 18.5 17 19.5 19" stroke="#2A2521" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M28.5 19C29.5 17 31.5 17 32.5 19" stroke="#2A2521" strokeWidth="2.3" strokeLinecap="round" />
      <path
        d="M15 27C17 33 31 33 33 27"
        stroke="#2A2521"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PaperClipDoodle({ className, size = 34 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13 16V33C13 38 17 41 21 41C25 41 28 37.5 28 33V12C28 6.5 23.8 3 18.5 3C13.2 3 9 6.8 9 12.5V31"
        stroke="#595048"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeadphonesDoodle({ className, size = 44 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 30V24C11 15.7 17.7 9 26 9C34.3 9 41 15.7 41 24V30"
        stroke="#2A2521"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <rect x="7" y="27" width="8" height="14" rx="4" fill="#DCEADF" stroke="#2A2521" strokeWidth="2.2" />
      <rect x="37" y="27" width="8" height="14" rx="4" fill="#DCEADF" stroke="#2A2521" strokeWidth="2.2" />
    </svg>
  );
}

export function FlowerDoodle({ className, size = 38 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="22" cy="11" r="6" fill="#EBE5F5" stroke="#2A2521" strokeWidth="2" />
      <circle cx="32" cy="18" r="6" fill="#EBE5F5" stroke="#2A2521" strokeWidth="2" />
      <circle cx="28" cy="30" r="6" fill="#EBE5F5" stroke="#2A2521" strokeWidth="2" />
      <circle cx="16" cy="30" r="6" fill="#EBE5F5" stroke="#2A2521" strokeWidth="2" />
      <circle cx="12" cy="18" r="6" fill="#EBE5F5" stroke="#2A2521" strokeWidth="2" />
      <circle cx="22" cy="22" r="6" fill="#FFF2BE" stroke="#2A2521" strokeWidth="2" />
    </svg>
  );
}

export function LightbulbDoodle({ className, size = 44 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 9C16.8 9 12 14.3 12 20.5C12 24.8 14.3 28 17 30.8C18.2 32 19 33.8 19 36H29C29 33.8 29.8 32 31 30.8C33.7 28 36 24.8 36 20.5C36 14.3 31.2 9 24 9Z"
        fill="#FFF2BE"
        stroke="#2A2521"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="19" y="36" width="10" height="5" rx="1.5" fill="#DCEADF" stroke="#2A2521" strokeWidth="2" />
      <path d="M21 44H27" stroke="#2A2521" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 3V5M8 15L10 16M40 15L38 16" stroke="#2A2521" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function DramaMaskDoodle({ className, size = 44 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 14C11 11 18 9 26 9C34 9 41 11 41 14V25C41 35 34.5 42 26 42C17.5 42 11 35 11 25V14Z"
        fill="#F7DDE2"
        stroke="#2A2521"
        strokeWidth="2.2"
      />
      <path d="M18 21L22 23M34 21L30 23" stroke="#2A2521" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="26" cy="31" rx="4.5" ry="3.2" fill="#FFFDF7" stroke="#2A2521" strokeWidth="2" />
      <path d="M43 9L46 6M45 14H49" stroke="#2A2521" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
