import { useState } from "react";
import SectionIntro from "@/components/common/SectionIntro";
import { documents, workflow } from "@/utils/homeData";

function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(3);
  const currentWorkflowStep = workflow[activeStep] ?? workflow[0];
  return (
    <>
      <section id="workflow" className="workflow-section">
        <div className="workflow-inner">
          <div className="workflow-heading">
            <SectionIntro
              eyebrow="HOW GOVERNIX WORKS"
              title="From institutional documents to reliable answers."
              description="A deliberate process keeps every answer connected to the knowledge behind it."
            />
            <span className="workflow-count">
              THE KNOWLEDGE
              <br />
              <b>JOURNEY · 07 STEPS</b>
            </span>
          </div>
          <div className="workflow-journey">
            <div className="journey-rail">
              <span
                className="journey-progress"
                style={{
                  width: `${(activeStep / (workflow.length - 1)) * 100}%`,
                }}
              />
            </div>
            {workflow.map(({ title, text, icon: Icon }, index) => (
              <button
                key={title}
                className={`journey-step${activeStep === index ? " journey-step--active" : ""}${index < activeStep ? " journey-step--complete" : ""}`}
                onClick={() => setActiveStep(index)}
                aria-pressed={activeStep === index}
              >
                <span className="journey-node">
                  <Icon />
                </span>
                <span className="journey-number">0{index + 1}</span>
                <b>{title}</b>
                <small>{text}</small>
              </button>
            ))}
          </div>
          <div className="workflow-current">
            <span>
              <span className="orange-indicator" /> CURRENT STAGE
            </span>
            <b>
              0{activeStep + 1} &nbsp; {currentWorkflowStep.title}
            </b>
            <p>{currentWorkflowStep.text}</p>
            <span className="workflow-current-icon">
              {(() => {
                const CurrentIcon = currentWorkflowStep.icon;
                return <CurrentIcon />;
              })()}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default WorkflowSection;
