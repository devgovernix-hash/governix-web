import { ArrowRight, ChevronLeft, ChevronRight, FileCheck2, LockKeyhole } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { documents, useCases } from "@/utils/homeData";

function UseCasesSection({ activeUseCase, setActiveUseCase }) {
  const activeCase = useCases[activeUseCase] ?? useCases[0];
  const ActiveCaseIcon = activeCase.icon;
  return (
    <>
      <section id="use-cases" className="use-cases-section">
        <div className="use-cases-inner">
          <SectionIntro
            className="use-cases-intro"
            eyebrow="BANKING KNOWLEDGE, IN PRACTICE"
            title="Supporting every layer of banking knowledge."
            description="From a branch procedure to an institution-wide policy, make important guidance easier to discover."
          />
          <div className="use-case-pills" role="tablist" aria-label="Banking knowledge use cases">
            {useCases.map((item, index) => {
              const PillIcon = item.icon;
              return (
                <button
                  key={item.name}
                  className={`use-case-pill${activeUseCase === index ? " use-case-pill--active" : ""}`}
                  role="tab"
                  aria-selected={activeUseCase === index}
                  onClick={() => setActiveUseCase(index)}
                >
                  <PillIcon /> {item.name}
                </button>
              );
            })}
          </div>
          <article className="use-case-spotlight" role="tabpanel">
            <div className="spotlight-copy">
              <span className="spotlight-number">0{activeUseCase + 1}</span>
              <span className="spotlight-label">{activeCase.name}</span>
              <h3>{activeCase.short}</h3>
              <p>{activeCase.description}</p>
              <a className="spotlight-link" href="#documents">
                Explore document governance <ArrowRight />
              </a>
              <div className="spotlight-controls">
                <button
                  aria-label="Previous use case"
                  onClick={() =>
                    setActiveUseCase((activeUseCase + useCases.length - 1) % useCases.length)
                  }
                >
                  <ChevronLeft />
                </button>
                <div className="spotlight-dots" aria-hidden="true">
                  {useCases.map((item, index) => (
                    <i
                      key={item.name}
                      className={activeUseCase === index ? "spotlight-dot--active" : ""}
                    />
                  ))}
                </div>
                <button
                  aria-label="Next use case"
                  onClick={() => setActiveUseCase((activeUseCase + 1) % useCases.length)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
            <div className="spotlight-visual" aria-hidden="true">
              <div className="spotlight-sheet spotlight-sheet--back" />
              <div className="spotlight-sheet spotlight-sheet--mid" />
              <div className="spotlight-sheet spotlight-sheet--front">
                <div className="sheet-head">
                  <span className="sheet-icon">
                    <ActiveCaseIcon />
                  </span>
                  <span>
                    <small>RELEVANT DOCUMENT</small>
                    <b>{activeCase.document}</b>
                  </span>
                </div>
                <div className="sheet-lines">
                  <i />
                  <i />
                  <i className="sheet-line--short" />
                </div>
                <div className="sheet-highlight">
                  <span>Section 4.2</span>
                  <p>Approved guidance that answers this question, traced to its source page.</p>
                </div>
                <div className="sheet-lines">
                  <i />
                  <i className="sheet-line--short" />
                </div>
              </div>
              <span className="spotlight-badge spotlight-badge--source">
                <FileCheck2 /> Approved source
              </span>
              <span className="spotlight-badge spotlight-badge--role">
                <LockKeyhole /> Role-aware
              </span>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default UseCasesSection;
