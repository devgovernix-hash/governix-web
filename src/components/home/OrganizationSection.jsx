import { useState } from "react";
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
  const [activeRole, setActiveRole] = useState(1);
  const currentRole = orgRoles[activeRole] ?? orgRoles[0];
  const lvl = (index) => (activeRole === index ? " orgx-level--active" : "");

  return (
    <section id="organization" className="organization-section">
      <div className="organization-inner orgx-layout">
        {/* Left Side: Section Intro and Interactive Role Tabs */}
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
            {orgRoles.map(({ level, title, scope, icon: Icon }, index) => (
              <motion.button
                key={title}
                type="button"
                role="tab"
                aria-selected={activeRole === index}
                className={`orgx-role${activeRole === index ? " orgx-role--active" : ""}`}
                onClick={() => setActiveRole(index)}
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
              </motion.button>
            ))}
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

        {/* Right Side: Interactive Hierarchy Canvas */}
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
            <span>4 LEVELS</span>
          </div>

          {/* Org Hierarchy Visual Chart */}
          <div className="orgx-chart">
            {/* Level 0: Master Admin */}
            <motion.div
              className={`orgx-level orgx-node orgx-node--master${lvl(0)}`}
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              animate={activeRole === 0 ? { scale: 1.04 } : { scale: 1 }}
            >
              <span className="orgx-node-icon">
                <Globe2 />
              </span>
              <span>
                <b>Governix platform</b>
                <small>Master Admin</small>
              </span>
            </motion.div>

            <motion.span
              className="orgx-stem"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.35 }}
              style={{ originY: 0 }}
            />

            {/* Level 1: Organization Admin */}
            <motion.div
              className={`orgx-level orgx-node orgx-node--org${lvl(1)}`}
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              animate={activeRole === 1 ? { scale: 1.04 } : { scale: 1 }}
            >
              <span className="orgx-node-icon">
                <Building2 />
              </span>
              <span>
                <b>Northstar Bank</b>
                <small>Organization Admin</small>
              </span>
            </motion.div>

            <motion.span
              className="orgx-stem"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              style={{ originY: 0 }}
            />

            {/* Level 2 & 3: Branches and Teams */}
            <div className="orgx-branches">
              {orgBranches.map(({ name, teams }, bIdx) => (
                <motion.div
                  className="orgx-branch"
                  key={name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.55 + bIdx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.div
                    className={`orgx-level orgx-node orgx-node--branch${lvl(2)}`}
                    animate={activeRole === 2 ? { scale: 1.03 } : { scale: 1 }}
                  >
                    <span className="orgx-node-icon">
                      <GitBranch />
                    </span>
                    <span>
                      <b>{name}</b>
                      <small>Branch Manager</small>
                    </span>
                  </motion.div>

                  <span className="orgx-stem orgx-stem--short" />

                  <motion.div
                    className={`orgx-level orgx-teams${lvl(3)}`}
                    animate={activeRole === 3 ? { scale: 1.02 } : { scale: 1 }}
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
