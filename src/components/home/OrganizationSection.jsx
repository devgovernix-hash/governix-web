import { useState, useEffect } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  GitBranch,
  Globe2,
  Network,
  UsersRound,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { orgRoles, orgBranches } from "@/utils/homeData";
import { motion, AnimatePresence } from "motion/react";

function OrganizationSection() {
  const [activeRole, setActiveRole] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through the hierarchy roles periodically (every 3.8 seconds)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveRole((prev) => (prev + 1) % orgRoles.length);
    }, 3800);

    return () => clearInterval(timer);
  }, [isPaused]);

  const currentRole = orgRoles[activeRole] ?? orgRoles[0];
  const lvl = (index) => (activeRole === index ? " orgx-level--active" : "");

  return (
    <section
      id="organization"
      className="organization-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="organization-inner orgx-layout">
        {/* Left Side: Section Intro and Interactive Auto-Flowing Role Tabs */}
        <div className="orgx-side">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionIntro
              eyebrow="ORGANIZATION & RESPONSIBILITY"
              title="One connected structure across every level of your institution."
              description="A clear hierarchy brings people, branches and institutional knowledge into alignment. Choose a role to see where it sits."
            />
          </motion.div>

          <div
            className="orgx-roles"
            role="tablist"
            aria-label="Institution roles"
          >
            {orgRoles.map(({ level, title, scope, icon: Icon }, index) => {
              const isActive = activeRole === index;
              return (
                <motion.button
                  key={title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`orgx-role relative overflow-hidden${isActive ? " orgx-role--active" : ""}`}
                  onClick={() => {
                    setActiveRole(index);
                  }}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    x: 4,
                    transition: { duration: 0.18 },
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="orgx-role-level">{level}</span>
                  <span className="orgx-role-icon">
                    <Icon />
                  </span>
                  <span className="orgx-role-copy">
                    <b>{title}</b>
                    <small>{scope}</small>
                  </span>
                  <ChevronRight className="orgx-role-arrow" />

                  {/* Animated Progress Timer Bar for Auto-Flow */}
                  {isActive && !isPaused && (
                    <motion.div
                      key={`timer-progress-${index}`}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gov-accent origin-left pointer-events-none"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 3.8, ease: "linear" }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          <motion.a
            className="text-link"
            href="#access"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            whileHover={{ x: 3 }}
          >
            Explore document access <ArrowRight />
          </motion.a>
        </div>

        {/* Right Side: Interactive Hierarchy Canvas with Pixel-Perfect Curved Connection Lines */}
        <motion.div
          className="orgx-canvas"
          aria-label="Institution hierarchy chart"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.15,
          }}
        >
          {/* Canvas Top Bar */}
          <div className="orgx-canvas-top">
            <span>
              <Network /> NORTHSTAR BANK · LIVE STRUCTURE
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gov-accent animate-pulse" />
              4 LEVELS
            </span>
          </div>

          {/* Org Hierarchy Visual Chart */}
          <div className="orgx-chart">
            {/* Level 0: Master Admin */}
            <motion.div
              className={`orgx-level orgx-node orgx-node--master${lvl(0)} cursor-pointer`}
              onClick={() => setActiveRole(0)}
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              animate={activeRole === 0 ? { scale: 1.05 } : { scale: 1 }}
            >
              <span className="orgx-node-icon">
                <Globe2 />
              </span>
              <span>
                <b>Governix platform</b>
                <small>Master Admin</small>
              </span>
            </motion.div>

            {/* Stem 1: Master Admin -> Org Admin */}
            <div className="relative w-[2px] h-[26px] bg-gov-border/60 overflow-hidden my-0">
              <motion.div
                className="w-full bg-gov-accent shadow-[0_0_8px_#f97316]"
                initial={false}
                animate={{
                  height: activeRole >= 1 ? "100%" : "0%",
                }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              />
            </div>

            {/* Level 1: Organization Admin */}
            <motion.div
              className={`orgx-level orgx-node orgx-node--org${lvl(1)} cursor-pointer`}
              onClick={() => setActiveRole(1)}
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              animate={activeRole === 1 ? { scale: 1.05 } : { scale: 1 }}
            >
              <span className="orgx-node-icon">
                <Building2 />
              </span>
              <span>
                <b>Northstar Bank</b>
                <small>Organization Admin</small>
              </span>
            </motion.div>

            {/* Stem 2: Org Admin -> Top of Branch Connector */}
            <div className="relative w-[2px] h-[20px] bg-gov-border/60 overflow-hidden my-0">
              <motion.div
                className="w-full bg-gov-accent shadow-[0_0_8px_#f97316]"
                initial={false}
                animate={{
                  height: activeRole >= 2 ? "100%" : "0%",
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </div>

            {/* Clean Curved Branch Connector: Strictly Vector Lines, Zero Box or Overlay Artifacts */}
            <div className="grid grid-cols-3 gap-[14px] w-full h-[24px] pointer-events-none">
              {/* Column 1: Smooth curved line turning into Mumbai Central center */}
              <div className="relative h-full overflow-visible">
                <svg
                  className="absolute top-0 right-[-7px] h-full overflow-visible"
                  style={{ width: "calc(50% + 7px)" }}
                  viewBox="0 0 100 24"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M 100 1 L 14 1 Q 1 1 1 14 L 1 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gov-border/60"
                  />
                  {activeRole >= 2 && (
                    <motion.path
                      d="M 100 1 L 14 1 Q 1 1 1 14 L 1 24"
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ filter: "drop-shadow(0 0 4px #f97316)" }}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                    />
                  )}
                </svg>
              </div>

              {/* Column 2: Center T-Junction across gap and dropping into Pune West center */}
              <div className="relative h-full overflow-visible">
                <svg
                  className="absolute top-0 left-[-7px] right-[-7px] w-[calc(100%+14px)] h-full overflow-visible"
                  viewBox="0 0 100 24"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <line
                    x1="0"
                    y1="1"
                    x2="100"
                    y2="1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gov-border/60"
                  />
                  <line
                    x1="50"
                    y1="1"
                    x2="50"
                    y2="24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gov-border/60"
                  />
                  {activeRole >= 2 && (
                    <>
                      <motion.line
                        x1="0"
                        y1="1"
                        x2="100"
                        y2="1"
                        stroke="#f97316"
                        strokeWidth="2"
                        strokeLinecap="round"
                        style={{ filter: "drop-shadow(0 0 4px #f97316)" }}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: "easeInOut" }}
                      />
                      <motion.line
                        x1="50"
                        y1="1"
                        x2="50"
                        y2="24"
                        stroke="#f97316"
                        strokeWidth="2"
                        strokeLinecap="round"
                        style={{ filter: "drop-shadow(0 0 4px #f97316)" }}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: "easeInOut" }}
                      />
                    </>
                  )}
                </svg>
              </div>

              {/* Column 3: Smooth curved line turning into Delhi North center */}
              <div className="relative h-full overflow-visible">
                <svg
                  className="absolute top-0 left-[-7px] h-full overflow-visible"
                  style={{ width: "calc(50% + 7px)" }}
                  viewBox="0 0 100 24"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M 0 1 L 86 1 Q 99 1 99 14 L 99 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gov-border/60"
                  />
                  {activeRole >= 2 && (
                    <motion.path
                      d="M 0 1 L 86 1 Q 99 1 99 14 L 99 24"
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ filter: "drop-shadow(0 0 4px #f97316)" }}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                    />
                  )}
                </svg>
              </div>
            </div>

            {/* Level 2 & 3: Branches and Teams */}
            <div className="orgx-branches">
              {orgBranches.map(({ name, teams }) => (
                <motion.div className="orgx-branch" key={name}>
                  <motion.div
                    className={`orgx-level orgx-node orgx-node--branch${lvl(2)} cursor-pointer`}
                    onClick={() => setActiveRole(2)}
                    animate={activeRole === 2 ? { scale: 1.04 } : { scale: 1 }}
                  >
                    <span className="orgx-node-icon">
                      <GitBranch />
                    </span>
                    <span>
                      <b>{name}</b>
                      <small>Branch Manager</small>
                    </span>
                  </motion.div>

                  {/* Stem 3 to Teams */}
                  <div className="relative w-[2px] h-[16px] bg-gov-border/60 overflow-hidden my-1">
                    <motion.div
                      className="w-full bg-gov-accent shadow-[0_0_8px_#f97316]"
                      initial={false}
                      animate={{
                        height: activeRole >= 3 ? "100%" : "0%",
                      }}
                      transition={{
                        duration: 0.45,
                        ease: "easeInOut",
                      }}
                    />
                  </div>

                  <motion.div
                    className={`orgx-level orgx-teams${lvl(3)} cursor-pointer`}
                    onClick={() => setActiveRole(3)}
                    animate={activeRole === 3 ? { scale: 1.03 } : { scale: 1 }}
                  >
                    {teams.map((team) => (
                      <span key={team}>
                        <UsersRound /> {team}
                      </span>
                    ))}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Role Detail Card with Animated Role Transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRole.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="orgx-detail"
              aria-live="polite"
            >
              <div className="orgx-detail-head">
                <span className="orgx-detail-level">
                  LEVEL {currentRole.level}
                </span>
                <b>{currentRole.title}</b>
                <p>{currentRole.text}</p>
              </div>
              <ul>
                {currentRole.duties.map((duty, dIdx) => (
                  <motion.li
                    key={duty}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: dIdx * 0.05,
                    }}
                  >
                    <Check /> {duty}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default OrganizationSection;
