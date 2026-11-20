import React from "react";

const indianBanks = [
  {
    name: "HDFC Bank",
    symbol: (
      <svg
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 175 32"
        fill="none"
      >
        <g transform="translate(0, 3)">
          <rect x="0" y="0" width="26" height="26" fill="#004c8f" rx="3" />
          <rect x="9.5" y="0" width="7" height="26" fill="#ed1c24" />
          <rect x="0" y="9.5" width="26" height="7" fill="#ed1c24" />
          <rect x="5" y="5" width="16" height="16" fill="#ffffff" />
          <rect x="9.5" y="9.5" width="7" height="7" fill="#004c8f" />
        </g>
        <text
          x="36"
          y="21"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="16"
          fontWeight="900"
          fill="#004c8f"
          letterSpacing="0.6"
        >
          HDFC BANK
        </text>
      </svg>
    ),
  },
  {
    name: "State Bank of India",
    symbol: (
      <svg
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 215 32"
        fill="none"
      >
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#00a5ec" />
          <circle cx="13" cy="9.5" r="4.5" fill="#ffffff" />
          <rect x="11.2" y="9.5" width="3.6" height="16" fill="#ffffff" />
        </g>
        <text
          x="36"
          y="22"
          fontFamily="Arial, sans-serif"
          fontSize="18"
          fontWeight="800"
          fill="#004b87"
          letterSpacing="0.5"
        >
          SBI
        </text>
        <text
          x="76"
          y="21"
          fontFamily="Arial, sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="#0080c6"
        >
          State Bank of India
        </text>
      </svg>
    ),
  },
  {
    name: "ICICI Bank",
    symbol: (
      <svg
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 170 32"
        fill="none"
      >
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#f37021" />
          <path
            d="M 13 4 C 18 7, 21 13, 17 19 C 14 22, 9 20, 9 16 C 9 12, 13 9, 13 4 Z"
            fill="#ffffff"
          />
          <circle cx="9.5" cy="9.5" r="2.2" fill="#ffffff" />
        </g>
        <text
          x="36"
          y="22"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="18"
          fontWeight="bold"
          fill="#a82024"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 170 32"
        fill="none"
      >
        <g transform="translate(0, 3)">
          <path d="M 0 0 L 26 0 L 13 26 Z" fill="#97144d" />
          <path d="M 6 0 L 20 0 L 13 16 Z" fill="#ffffff" />
          <path d="M 9.5 0 L 16.5 0 L 13 9 Z" fill="#97144d" />
        </g>
        <text
          x="36"
          y="21"
          fontFamily="Arial, sans-serif"
          fontSize="16"
          fontWeight="900"
          fill="#97144d"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 200 32"
        fill="none"
      >
        <g transform="translate(0, 4)">
          <rect x="0" y="0" width="24" height="24" rx="5" fill="#ed1c24" />
          <path
            d="M 6 12 C 6 7.5, 10 7.5, 12 12 C 14 16.5, 18 16.5, 18 12 C 18 7.5, 14 7.5, 12 12 C 10 16.5, 6 16.5, 6 12 Z"
            stroke="#ffffff"
            strokeWidth="2.4"
            fill="none"
          />
        </g>
        <text
          x="34"
          y="22"
          fontFamily="Arial, sans-serif"
          fontSize="18"
          fontWeight="900"
          fill="#ed1c24"
          letterSpacing="-0.2"
        >
          kotak
        </text>
        <text
          x="88"
          y="21"
          fontFamily="Arial, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill="#003366"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 195 32"
        fill="none"
      >
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#f26522" />
          <path
            d="M 6 13 A 7 7 0 0 1 20 13 A 7 7 0 0 1 13 20"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="13" cy="13" r="3" fill="#ffffff" />
        </g>
        <text
          x="36"
          y="21"
          fontFamily="Arial, sans-serif"
          fontSize="16"
          fontWeight="800"
          fill="#f26522"
          letterSpacing="0.2"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 220 32"
        fill="none"
      >
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#a20034" />
          <circle
            cx="13"
            cy="13"
            r="9.5"
            stroke="#fdb913"
            strokeWidth="2.2"
            fill="none"
          />
          <text
            x="7"
            y="18"
            fontFamily="Arial, sans-serif"
            fontSize="14"
            fontWeight="bold"
            fill="#fdb913"
          >
            p
          </text>
        </g>
        <text
          x="36"
          y="21"
          fontFamily="Arial, sans-serif"
          fontSize="14.5"
          fontWeight="700"
          fill="#a20034"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 175 32"
        fill="none"
      >
        <g transform="translate(0, 4)">
          <polygon points="0,22 13,0 23,17" fill="#0091df" />
          <polygon points="8,24 18,7 26,24" fill="#ffd100" />
        </g>
        <text
          x="34"
          y="22"
          fontFamily="Arial, sans-serif"
          fontSize="17"
          fontWeight="800"
          fill="#0091df"
          letterSpacing="0.3"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 195 32"
        fill="none"
      >
        <g transform="translate(0, 4)">
          <rect x="0" y="0" width="24" height="24" rx="4" fill="#9d1d27" />
          <path
            d="M 5 6 L 19 6 M 5 12 L 15 12 M 5 18 L 19 18"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <text
          x="32"
          y="22"
          fontFamily="Arial, sans-serif"
          fontSize="16"
          fontWeight="900"
          fill="#9d1d27"
          letterSpacing="0.2"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 185 32"
        fill="none"
      >
        <g transform="translate(0, 3)">
          <circle cx="13" cy="13" r="13" fill="#800000" />
          <path d="M 6 18 C 7 10, 19 10, 20 18 Z" fill="#ffffff" />
          <circle cx="13" cy="9" r="2.5" fill="#ffffff" />
        </g>
        <text
          x="35"
          y="22"
          fontFamily="Georgia, serif"
          fontSize="17"
          fontWeight="bold"
          fill="#800000"
          letterSpacing="0.3"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 155 32"
        fill="none"
      >
        <g transform="translate(0, 4)">
          <polygon points="0,0 22,0 22,17 11,24 0,17" fill="#003366" />
          <path
            d="M 4 11 L 9 16 L 18 6"
            stroke="#ed1c24"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
        <text
          x="30"
          y="22"
          fontFamily="Arial, sans-serif"
          fontSize="17"
          fontWeight="900"
          fill="#003366"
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
        className="h-7 md:h-8 w-auto flex-none"
        viewBox="0 0 210 32"
        fill="none"
      >
        <g transform="translate(0, 4)">
          <path
            d="M 0 0 L 0 15 C 0 20, 8 20, 8 15 L 8 0"
            stroke="#004c8f"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 7 4 L 7 17 C 7 22, 15 22, 15 17 L 15 4"
            stroke="#e11d48"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>
        <text
          x="26"
          y="21"
          fontFamily="Arial, sans-serif"
          fontSize="15"
          fontWeight="700"
          fill="#004c8f"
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
    <section className="relative w-full py-6 overflow-hidden bg-gov-surface">
      <div className="mx-auto max-w-[1500px] px-6 text-center">
        {/* Marquee Track Container with gradient fade edges */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max items-center gap-16 md:gap-20 animate-marquee hover:[animation-play-state:paused]">
            {marqueeItems.map((bank, idx) => (
              <div
                key={`${bank.name}-${idx}`}
                className="flex items-center justify-center transition-transform duration-200 hover:scale-105 select-none"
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
