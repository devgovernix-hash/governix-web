import { useState, useEffect } from "react";
import SectionIntro from "@/components/common/SectionIntro";
import { workflow } from "@/utils/homeData";
import { motion, AnimatePresence } from "motion/react";

function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance through the knowledge journey steps
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflow.length);
    }, 3600);

    return () => clearInterval(timer);
  }, [isPaused]);

  const currentWorkflowStep = workflow[activeStep] ?? workflow[0];

  return (
    <section
      id="workflow"
      className="workflow-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="workflow-inner">
        {/* Section Heading with Entrance Animation */}
        <div className="workflow-heading">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionIntro
              eyebrow="HOW GOVERNIX WORKS"
              title="From institutional documents to reliable answers."
              description="A deliberate process keeps every answer connected to the knowledge behind it."
            />
          </motion.div>

          <motion.span
            className="workflow-count"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            THE KNOWLEDGE
            <br />
            <b>JOURNEY · 07 STEPS</b>
          </motion.span>
        </div>
        <div className="workflow-journey">
          {/* Base Neutral Rail across the whole track */}
          <div className="absolute top-[15px] left-0 right-0 h-[2px] bg-gov-border/60 pointer-events-none" />

          {/* Dynamic Active Progress Rail from Node 1 center to Node 7 center */}
          <div
            className="absolute top-[15px] pointer-events-none"
            style={{
              left: "16px",
              right: "calc((100% - 84px) / 7 - 16px)",
              height: "2px",
            }}
          >
            <motion.div
              className="relative h-full bg-gov-accent shadow-[0_0_4px_rgba(249,115,22,0.5)]"
              initial={{ width: "0%" }}
              animate={{
                width: `${(activeStep / (workflow.length - 1)) * 100}%`,
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Traveling Glowing Head at Line Tip */}
              <span className="absolute -top-[2px] -right-[3px] w-[6px] h-[6px] rounded-full bg-gov-accent shadow-[0_0_6px_#f97316] animate-pulse" />
            </motion.div>
          </div>

          {/* Staggered Step Buttons */}
          {workflow.map(({ title, text, icon: Icon }, index) => {
            const isActive = activeStep === index;
            const isComplete = index < activeStep;

            return (
              <motion.button
                key={title}
                type="button"
                className={`journey-step${isActive ? " journey-step--active" : ""}${isComplete ? " journey-step--complete" : ""}`}
                onClick={() => setActiveStep(index)}
                aria-pressed={isActive}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
              >
                <motion.span
                  className="journey-node"
                  animate={
                    isActive
                      ? {
                          scale: 1.1,
                          boxShadow: "0 0 0 5px var(--gov-soft)",
                        }
                      : { scale: 1, boxShadow: "0 0 0 0px transparent" }
                  }
                  transition={{ duration: 0.25 }}
                >
                  <Icon />
                </motion.span>
                <span className="journey-number">0{index + 1}</span>
                <b>{title}</b>
                <small>{text}</small>
              </motion.button>
            );
          })}
        </div>

        {/* Current Stage Card with Smooth Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            className="workflow-current"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <span>
              <span className="w-2 h-2 rounded-full bg-gov-accent animate-pulse" />{" "}
              CURRENT STAGE
            </span>
            <b>
              0{activeStep + 1} &nbsp; {currentWorkflowStep.title}
            </b>
            <p>{currentWorkflowStep.text}</p>
            <motion.span
              key={`icon-${activeStep}`}
              className="workflow-current-icon"
              initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {(() => {
                const CurrentIcon = currentWorkflowStep.icon;
                return <CurrentIcon />;
              })()}
            </motion.span>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default WorkflowSection;
