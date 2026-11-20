import React from "react";

const indianBanks = [
  {
    name: "State Bank of India",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 170 32"
        fill="currentColor"
      >
        {/* SBI Circle with keyhole */}
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#0284c7" />
          <circle cx="13" cy="10" r="4.5" fill="#ffffff" />
          <rect x="11.2" y="10" width="3.6" height="15" fill="#ffffff" />
        </g>
        <text
          x="35"
          y="22"
          fontFamily="system-ui, sans-serif"
          fontSize="18"
          fontWeight="800"
          fill="currentColor"
          letterSpacing="0.5"
        >
          SBI
        </text>
        <text
          x="72"
          y="21"
          fontFamily="system-ui, sans-serif"
          fontSize="10"
          fontWeight="600"
          fill="currentColor"
          opacity="0.8"
        >
          State Bank of India
        </text>
      </svg>
    ),
  },
  {
    name: "HDFC Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 160 32"
        fill="currentColor"
      >
        {/* HDFC Grid Symbol */}
        <g transform="translate(0, 3)">
          <rect x="0" y="0" width="26" height="26" rx="2" fill="#004c8f" />
          <rect x="5" y="5" width="16" height="16" fill="#ffffff" />
          <rect x="9" y="0" width="8" height="26" fill="#ed1c24" />
          <rect x="0" y="9" width="26" height="8" fill="#ed1c24" />
          <rect x="9" y="9" width="8" height="8" fill="#ffffff" />
        </g>
        <text
          x="36"
          y="22"
          fontFamily="system-ui, sans-serif"
          fontSize="17"
          fontWeight="900"
          fill="currentColor"
          letterSpacing="0.8"
        >
          HDFC BANK
        </text>
      </svg>
    ),
  },
  {
    name: "ICICI Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 160 32"
        fill="currentColor"
      >
        {/* ICICI Flame Logo */}
        <g transform="translate(0, 2)">
          <circle cx="14" cy="14" r="14" fill="#f37021" />
          <path
            d="M 14 5 C 19 8, 22 14, 18 20 C 15 22, 10 21, 10 17 C 10 13, 14 10, 14 5 Z"
            fill="#ffffff"
          />
          <circle cx="10" cy="10" r="2.5" fill="#ffffff" />
        </g>
        <text
          x="36"
          y="22"
          fontFamily="Georgia, serif"
          fontSize="18"
          fontWeight="bold"
          fill="currentColor"
          letterSpacing="0.2"
        >
          ICICI Bank
        </text>
      </svg>
    ),
  },
  {
    name: "Axis Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 155 32"
        fill="currentColor"
      >
        {/* Axis Maroon Inverted Triangle */}
        <g transform="translate(0, 3)">
          <path d="M 0 0 L 26 0 L 13 26 Z" fill="#97144d" />
          <path d="M 5 0 L 21 0 L 13 18 Z" fill="#ffffff" />
          <path d="M 8 0 L 18 0 L 13 12 Z" fill="#97144d" />
        </g>
        <text
          x="35"
          y="22"
          fontFamily="system-ui, sans-serif"
          fontSize="17"
          fontWeight="800"
          fill="currentColor"
          letterSpacing="1"
        >
          AXIS BANK
        </text>
      </svg>
    ),
  },
  {
    name: "Kotak Mahindra Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 175 32"
        fill="currentColor"
      >
        {/* Kotak Infinity Logo */}
        <g transform="translate(0, 4)">
          <rect x="0" y="0" width="24" height="24" rx="4" fill="#ed1c24" />
          <path
            d="M 6 12 C 6 8, 10 8, 12 12 C 14 16, 18 16, 18 12 C 18 8, 14 8, 12 12 C 10 16, 6 16, 6 12 Z"
            stroke="#ffffff"
            strokeWidth="2.2"
            fill="none"
          />
        </g>
        <text
          x="32"
          y="21"
          fontFamily="system-ui, sans-serif"
          fontSize="18"
          fontWeight="900"
          fill="currentColor"
          letterSpacing="-0.2"
        >
          kotak
        </text>
        <text
          x="82"
          y="20"
          fontFamily="system-ui, sans-serif"
          fontSize="10"
          fontWeight="600"
          fill="currentColor"
          opacity="0.8"
        >
          Mahindra Bank
        </text>
      </svg>
    ),
  },
  {
    name: "Bank of Baroda",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 180 32"
        fill="currentColor"
      >
        {/* Baroda Rising Sun */}
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#f26522" />
          <path
            d="M 5 13 A 8 8 0 0 1 21 13 A 8 8 0 0 1 13 21"
            stroke="#ffffff"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="13" cy="13" r="3" fill="#ffffff" />
        </g>
        <text
          x="36"
          y="21"
          fontFamily="system-ui, sans-serif"
          fontSize="15"
          fontWeight="800"
          fill="currentColor"
          letterSpacing="0.3"
        >
          Bank of Baroda
        </text>
      </svg>
    ),
  },
  {
    name: "Punjab National Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 175 32"
        fill="currentColor"
      >
        {/* PNB Emblem */}
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#a20034" />
          <circle
            cx="13"
            cy="13"
            r="9"
            stroke="#fdb913"
            strokeWidth="2"
            fill="none"
          />
          <text
            x="8"
            y="18"
            fontFamily="system-ui, sans-serif"
            fontSize="13"
            fontWeight="bold"
            fill="#fdb913"
          >
            p
          </text>
        </g>
        <text
          x="35"
          y="21"
          fontFamily="system-ui, sans-serif"
          fontSize="15"
          fontWeight="700"
          fill="currentColor"
          letterSpacing="0.2"
        >
          Punjab National Bank
        </text>
      </svg>
    ),
  },
  {
    name: "Canara Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 160 32"
        fill="currentColor"
      >
        {/* Canara Interlocking Triangles */}
        <g transform="translate(0, 4)">
          <polygon points="0,20 14,0 24,16" fill="#0091df" />
          <polygon points="8,22 18,6 26,22" fill="#ffd100" opacity="0.9" />
        </g>
        <text
          x="34"
          y="22"
          fontFamily="system-ui, sans-serif"
          fontSize="17"
          fontWeight="800"
          fill="currentColor"
          letterSpacing="0.5"
        >
          Canara Bank
        </text>
      </svg>
    ),
  },
  {
    name: "IDFC FIRST Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 175 32"
        fill="currentColor"
      >
        <g transform="translate(0, 4)">
          <rect x="0" y="0" width="22" height="22" rx="3" fill="#9d1d27" />
          <path
            d="M 5 5 L 17 5 M 5 11 L 14 11 M 5 17 L 17 17"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
        <text
          x="30"
          y="21"
          fontFamily="system-ui, sans-serif"
          fontSize="15"
          fontWeight="800"
          fill="currentColor"
          letterSpacing="0.3"
        >
          IDFC FIRST Bank
        </text>
      </svg>
    ),
  },
  {
    name: "IndusInd Bank",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 165 32"
        fill="currentColor"
      >
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#800000" />
          <path d="M 7 17 C 8 10, 18 10, 19 17 Z" fill="#ffffff" />
        </g>
        <text
          x="35"
          y="22"
          fontFamily="Georgia, serif"
          fontSize="17"
          fontWeight="bold"
          fill="currentColor"
          letterSpacing="0.4"
        >
          IndusInd Bank
        </text>
      </svg>
    ),
  },
  {
    name: "YES BANK",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 140 32"
        fill="currentColor"
      >
        <g transform="translate(0, 4)">
          <polygon points="0,0 20,0 20,16 10,22 0,16" fill="#003366" />
          <path
            d="M 4 10 L 8 14 L 16 6"
            stroke="#ed1c24"
            strokeWidth="2.5"
            fill="none"
          />
        </g>
        <text
          x="28"
          y="22"
          fontFamily="system-ui, sans-serif"
          fontSize="17"
          fontWeight="900"
          fill="currentColor"
          letterSpacing="0.8"
        >
          YES BANK
        </text>
      </svg>
    ),
  },
  {
    name: "Union Bank of India",
    symbol: (
      <svg
        className="h-8 md:h-9 w-auto"
        viewBox="0 0 185 32"
        fill="currentColor"
      >
        <g transform="translate(0, 4)">
          <path
            d="M 0 0 L 0 14 C 0 19, 8 19, 8 14 L 8 0"
            stroke="#004c8f"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M 6 4 L 6 16 C 6 21, 14 21, 14 16 L 14 4"
            stroke="#e11d48"
            strokeWidth="2.5"
            fill="none"
          />
        </g>
        <text
          x="26"
          y="21"
          fontFamily="system-ui, sans-serif"
          fontSize="15"
          fontWeight="700"
          fill="currentColor"
          letterSpacing="0.2"
        >
          Union Bank of India
        </text>
      </svg>
    ),
  },
];

export default function BankMarquee() {
  const marqueeItems = [...indianBanks, ...indianBanks];

  return (
    <section className="relative w-full pt-12 pb-12 overflow-hidden bg-gov-surface">
      <div className="mx-auto max-w-[1280px] px-6 text-center">
        {/* Marquee Track Container with gradient fade edges */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max items-center gap-16 animate-marquee hover:[animation-play-state:paused]">
            {marqueeItems.map((bank, idx) => (
              <div
                key={`${bank.name}-${idx}`}
                className="flex items-center justify-center grayscale opacity-75 transition-all duration-200 hover:grayscale-0 hover:opacity-100 hover:scale-105 select-none text-gov-text"
                title={bank.name}
              >
                {bank.symbol}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
