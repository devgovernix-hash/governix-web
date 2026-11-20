import { FileCheck2, FileClock, FolderOpen } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import DocumentWorkspace from "@/components/home/DocumentWorkspace";
import { motion } from "motion/react";

const pillars = [
  {
    num: "01",
    Icon: FolderOpen,
    title: "Structured categories",
    desc: "Compliance, operations, lending and HR in one governed library.",
  },
  {
    num: "02",
    Icon: FileCheck2,
    title: "Effective dates",
    desc: "Know exactly which version applies, and from when.",
  },
  {
    num: "03",
    Icon: FileClock,
    title: "Transparent revisions",
    desc: "Every approved update is recorded with its full history.",
  },
];

function DocumentsSection() {
  return (
    <section id="documents" className="documents-section">
      <div className="documents-inner">
        {/* Section Heading with Entrance Animation */}
        <motion.div
          className="docx-heading"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionIntro
            eyebrow="DOCUMENT GOVERNANCE"
            title="Every document. Properly organized. Always traceable."
            description="Manage institutional policies, circulars, SOPs and operational records with structured categorization and version history."
          />
        </motion.div>

        {/* Tinted Stage with Document Workspace Preview */}
        <motion.div
          className="docx-stage"
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.15,
          }}
        >
          {/* Floating Callout 1: Version Approved */}
          <motion.span
            className="docx-callout docx-callout--version"
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.04, y: -2 }}
          >
            <span className="docx-callout-icon">
              <FileClock />
            </span>
            <span>
              <b>Version 3.2 approved</b>
              <small>Replaces v3.1 across all branches</small>
            </span>
          </motion.span>

          {/* Floating Callout 2: Document Count */}
          <motion.span
            className="docx-callout docx-callout--library"
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.04, y: -2 }}
          >
            <span className="docx-callout-icon">
              <FolderOpen />
            </span>
            <span>
              <b>248 documents</b>
              <small>5 governed categories</small>
            </span>
          </motion.span>

          <DocumentWorkspace />
        </motion.div>

        {/* 3 Pillar Feature Cards at the bottom of Stage */}
        <div className="docx-pillars">
          {pillars.map(({ num, Icon, title, desc }, index) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: 0.25 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3, transition: { duration: 0.18 } }}
            >
              <span className="docx-pillar-num">{num}</span>
              <Icon />
              <b>{title}</b>
              <p>{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DocumentsSection;
