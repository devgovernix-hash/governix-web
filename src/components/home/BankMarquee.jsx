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
    className: "h-6 md:h-7.5",
  },
  {
    name: "State Bank of India",
    logo: sbiLogo,
    className: "h-6 md:h-7.5",
  },
  {
    name: "ICICI Bank",
    logo: iciciLogo,
    className: "h-6 md:h-7.5",
  },
  {
    name: "Axis Bank",
    logo: axisLogo,
    className: "h-5 md:h-6.5",
  },
  {
    name: "Bank of Baroda",
    logo: bobLogo,
    className: "h-6 md:h-7.5",
  },
  {
    name: "Punjab National Bank",
    logo: pnbLogo,
    className: "h-5.5 md:h-7",
  },
  {
    name: "Canara Bank",
    logo: canaraLogo,
    className: "h-5.5 md:h-7",
  },
];

export default function BankMarquee() {
  // Repeating 4 times ensures a smooth continuous looping scroll across large screens
  const marqueeItems = [
    ...indianBanks,
    ...indianBanks,
    ...indianBanks,
    ...indianBanks,
  ];

  return (
    <section className="relative w-full py-8 md:py-10 overflow-hidden bg-gov-surface">
      {/* Centered container with generous side padding and smooth gradient fade edges matching reference */}
      <div className="relative mx-auto max-w-[1360px] px-6 sm:px-12 md:px-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_82%,transparent_100%)]">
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
                className={`${bank.className} w-auto max-w-[170px] object-contain flex-none select-none`}
                draggable="false"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
