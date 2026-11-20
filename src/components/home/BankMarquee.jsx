import React from "react";
import axisLogo from "@/assets/banks/axis.png";
import hdfcLogo from "@/assets/banks/hdfc.png";
import canaraLogo from "@/assets/banks/canara.png";
import sbiLogo from "@/assets/banks/sbi.png";
import iciciLogo from "@/assets/banks/icici.png";
import bobLogo from "@/assets/banks/bob.png";
import pnbLogo from "@/assets/banks/pnb.png";

// Only the 7 requested Indian banks with original transparent PNG logos
const indianBanks = [
  {
    name: "HDFC Bank",
    logo: hdfcLogo,
    className: "h-7 md:h-8",
  },
  {
    name: "State Bank of India",
    logo: sbiLogo,
    className: "h-7 md:h-8",
  },
  {
    name: "ICICI Bank",
    logo: iciciLogo,
    className: "h-7 md:h-8",
  },
  {
    name: "Axis Bank",
    logo: axisLogo,
    className: "h-6 md:h-7",
  },
  {
    name: "Bank of Baroda",
    logo: bobLogo,
    className: "h-7 md:h-8",
  },
  {
    name: "Punjab National Bank",
    logo: pnbLogo,
    className: "h-7 md:h-8",
  },
  {
    name: "Canara Bank",
    logo: canaraLogo,
    className: "h-7 md:h-8",
  },
];

export default function BankMarquee() {
  // Repeating 4 times ensures a smooth continuous looping scroll across large screens (up to 1500px+)
  const marqueeItems = [
    ...indianBanks,
    ...indianBanks,
    ...indianBanks,
    ...indianBanks,
  ];

  return (
    <section className="relative w-full max-w-[1500px] mx-auto py-6 overflow-hidden bg-gov-surface">
      <div className="mx-auto max-w-[1500px] px-6 text-center">
        {/* Marquee Track Container with subtle fade edges */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max items-center gap-16 md:gap-24 animate-marquee hover:[animation-play-state:paused]">
            {marqueeItems.map((bank, idx) => (
              <div
                key={`${bank.name}-${idx}`}
                className="flex items-center justify-center transition-transform duration-200 hover:scale-105 select-none"
                title={bank.name}
              >
                <img
                  src={bank.logo}
                  alt={bank.name}
                  className={`${bank.className} w-auto object-contain flex-none select-none`}
                  draggable="false"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
