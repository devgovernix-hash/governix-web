import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { capabilities, documents } from "@/utils/homeData";

function PlatformSection() {
  return (
    <>
      <section id="platform" className="platform-section">
        <div className="platform-inner">
          <SectionIntro
            eyebrow="THE GOVERNIX PLATFORM"
            title="Everything your institution needs to manage knowledge."
            description="Bring organizational responsibilities, institutional documents and intelligent information discovery together."
          />
          <div className="platform-strip">
            {capabilities.map(({ title, text, icon: Icon, className }, index) => (
              <article key={title} className={`platform-capability ${className}`}>
                <div className="capability-symbol">
                  <Icon />
                </div>
                <div className="capability-index">
                  0{index + 1} <span />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a
                  href={
                    index === 0
                      ? "#organization"
                      : index === 1
                        ? "#documents"
                        : index === 2
                          ? "#intelligence"
                          : "#access"
                  }
                  aria-label={`Explore ${title}`}
                >
                  <ArrowUpRight />
                </a>
              </article>
            ))}
          </div>
          <div className="platform-baseline">
            <span>ONE GOVERNED WORKSPACE</span>
            <span>
              Designed around the way banking organizations work <ArrowRight />
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default PlatformSection;
