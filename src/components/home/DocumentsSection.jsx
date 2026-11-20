import { FileCheck2, FileClock, FolderOpen } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import DocumentWorkspace from "@/components/home/DocumentWorkspace";
import { documents } from "@/utils/homeData";

function DocumentsSection() {
  return (
    <>
      <section id="documents" className="documents-section">
        <div className="documents-inner">
          <div className="docx-heading">
            <SectionIntro
              eyebrow="DOCUMENT GOVERNANCE"
              title="Every document. Properly organized. Always traceable."
              description="Manage institutional policies, circulars, SOPs and operational records with structured categorization and version history."
            />
          </div>
          <div className="docx-stage">
            <span className="docx-callout docx-callout--version">
              <span className="docx-callout-icon">
                <FileClock />
              </span>
              <span>
                <b>Version 3.2 approved</b>
                <small>Replaces v3.1 across all branches</small>
              </span>
            </span>
            <span className="docx-callout docx-callout--library">
              <span className="docx-callout-icon">
                <FolderOpen />
              </span>
              <span>
                <b>248 documents</b>
                <small>5 governed categories</small>
              </span>
            </span>
            <DocumentWorkspace />
          </div>
          <div className="docx-pillars">
            <div>
              <span className="docx-pillar-num">01</span>
              <FolderOpen />
              <b>Structured categories</b>
              <p>Compliance, operations, lending and HR in one governed library.</p>
            </div>
            <div>
              <span className="docx-pillar-num">02</span>
              <FileCheck2 />
              <b>Effective dates</b>
              <p>Know exactly which version applies, and from when.</p>
            </div>
            <div>
              <span className="docx-pillar-num">03</span>
              <FileClock />
              <b>Transparent revisions</b>
              <p>Every approved update is recorded with its full history.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DocumentsSection;
