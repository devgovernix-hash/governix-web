import { Check, LockKeyhole } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import {
  permissions,
  accessHierarchy,
  permissionColumns,
} from "@/utils/homeData";
import { motion } from "motion/react";

function AccessSection() {
  return (
    <section id="access" className="access-section">
      <div className="access-inner">
        {/* Section Heading with Entrance Animation */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionIntro
            className="access-intro"
            eyebrow="DOCUMENT ACCESS & GOVERNANCE"
            title="Right information. Right people. Right responsibilities."
            description="Visibility follows the organization: from global documents to the people who need them."
          />
        </motion.div>

        {/* 5-Step Access Rail with Animated Connecting Beam */}
        <ol
          className="access-rail relative"
          aria-label="How document visibility flows through the organization"
        >
          {/* Animated Connecting Beam over the track line */}
          <div className="absolute top-[27px] left-[10%] right-[10%] h-[2px] pointer-events-none overflow-hidden z-0">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-gov-accent to-gov-accent shadow-[0_0_10px_#f97316]"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>

          {accessHierarchy.map(({ label, detail, icon: Icon }, index) => {
            const isFinal = index === accessHierarchy.length - 1;
            return (
              <motion.li
                key={label}
                className={`access-node${isFinal ? " access-node--final" : ""}`}
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  scale: 1.03,
                  transition: { duration: 0.18 },
                }}
              >
                <motion.span
                  className="access-node-icon"
                  animate={
                    isFinal
                      ? {
                          boxShadow: [
                            "0 0 0 6px rgba(249,115,22,0.18)",
                            "0 0 0 14px rgba(249,115,22,0.06)",
                            "0 0 0 6px rgba(249,115,22,0.18)",
                          ],
                        }
                      : {}
                  }
                  transition={
                    isFinal
                      ? {
                          duration: 2.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                      : {}
                  }
                >
                  <Icon />
                </motion.span>
                <span className="access-node-text">
                  <small>0{index + 1}</small>
                  <b>{label}</b>
                  <em>{detail}</em>
                </span>
              </motion.li>
            );
          })}
        </ol>

        {/* Role Cards with Immersive Innerside and Directional Outerside Animations */}
        <div
          className="role-cards"
          role="list"
          aria-label="Role-based access across document categories"
        >
          {permissions.map(({ role, scope, icon: Icon, values }, cardIndex) => {
            const granted = values.filter((value) => value !== "none").length;

            // Directional entrance: Left card from left, Center card from bottom, Right card from right
            const initialDirection =
              cardIndex === 0
                ? { opacity: 0, x: -70, y: 0, scale: 0.95 }
                : cardIndex === 2
                  ? { opacity: 0, x: 70, y: 0, scale: 0.95 }
                  : { opacity: 0, x: 0, y: 50, scale: 0.93 };

            return (
              <motion.article
                className="role-card relative overflow-hidden"
                role="listitem"
                key={role}
                initial={initialDirection}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: 0.18 + cardIndex * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  borderColor: "rgba(249,115,22,0.55)",
                  boxShadow:
                    "0 14px 32px -8px rgba(249,115,22,0.18), 0 0 0 1px rgba(249,115,22,0.25)",
                  transition: { duration: 0.22 },
                }}
              >
                {/* Outerside Accent Glow Beam along Card Top Edge */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gov-accent to-transparent pointer-events-none"
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.35 + cardIndex * 0.14,
                    ease: "easeOut",
                  }}
                />

                {/* Card Header with Animated Icon and Count */}
                <header className="role-card-head">
                  <motion.span
                    className="role-card-icon"
                    initial={{ scale: 0.75, rotate: -10, opacity: 0 }}
                    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: 0.3 + cardIndex * 0.12,
                      ease: "easeOut",
                    }}
                  >
                    <Icon />
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.34 + cardIndex * 0.12,
                    }}
                  >
                    <b>{role}</b>
                    <small>{scope}</small>
                  </motion.span>
                  <motion.span
                    className="role-card-count"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.4 + cardIndex * 0.12,
                    }}
                  >
                    {granted}/{values.length}
                  </motion.span>
                </header>

                {/* Progressive Innerside Meter Bars */}
                <div className="role-meter" aria-hidden="true">
                  {values.map((value, vIndex) => (
                    <motion.i
                      key={`${role}-meter-${vIndex}`}
                      className={`role-meter-bar role-meter-bar--${value}`}
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.55,
                        delay: 0.42 + cardIndex * 0.1 + vIndex * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  ))}
                </div>

                {/* Staggered Permission Items with Dynamic Micro-Animations */}
                <ul className="role-access-list">
                  {values.map((value, pIndex) => (
                    <motion.li
                      key={`${role}-${permissionColumns[pIndex]}`}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: 0.46 + cardIndex * 0.08 + pIndex * 0.06,
                        ease: "easeOut",
                      }}
                      whileHover={{
                        x: 2,
                        transition: { duration: 0.12 },
                      }}
                    >
                      <span>{permissionColumns[pIndex]}</span>
                      <motion.span
                        className={`access-pill access-pill--${value}`}
                        initial={{ scale: 0.85, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.3,
                          delay: 0.5 + cardIndex * 0.08 + pIndex * 0.06,
                        }}
                      >
                        {value === "full" ? (
                          <>
                            <motion.span
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                delay: 0.56 + cardIndex * 0.08 + pIndex * 0.06,
                                type: "spring",
                                stiffness: 400,
                                damping: 15,
                              }}
                              className="inline-flex"
                            >
                              <Check />
                            </motion.span>{" "}
                            Full access
                          </>
                        ) : value === "limited" ? (
                          <>
                            <span className="access-pill-dot animate-pulse" />{" "}
                            Limited
                          </>
                        ) : (
                          "Not assigned"
                        )}
                      </motion.span>
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Security Note with Entrance Animation */}
        <motion.p
          className="access-note"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <LockKeyhole /> Permissions follow assigned responsibilities — and
          every change is recorded.
        </motion.p>
      </div>
    </section>
  );
}

export default AccessSection;
