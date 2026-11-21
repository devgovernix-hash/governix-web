import { useState } from "react";
import {
  Bell,
  BookOpen,
  FileCheck2,
  FileClock,
  FileText,
  History,
  Layers,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import DocumentWorkspace from "@/components/home/DocumentWorkspace";
import { motion } from "motion/react";

// 5 requested topics for the Centralized Document Ecosystem
const ecosystemPillars = [
  {
    num: "01",
    id: "policies",
    Icon: FileText,
    title: "Policies and circulars",
    desc: "Approved Master Directions, statutory circulars and lending policies.",
  },
  {
    num: "02",
    id: "notices",
    Icon: Bell,
    title: "Banking notices",
    desc: "Real-time regulatory alerts, benchmark updates and risk bulletins.",
  },
  {
    num: "03",
    id: "sops",
    Icon: BookOpen,
    title: "SOPs and guidelines",
    desc: "Standard operating procedures for branch operations and retail credit.",
  },
  {
    num: "04",
    id: "forms",
    Icon: FileCheck2,
    title: "Forms and manuals",
    desc: "Standardized account opening forms, appraisal kits and branch manuals.",
  },
  {
    num: "05",
    id: "history",
    Icon: History,
    title: "Document versions & history",
    desc: "Granular revision diffs, effective dates and immutable audit trails.",
  },
];

function DocumentsSection() {
  const [activeTopic, setActiveTopic] = useState("all");

  const handleSelectTopic = (topicId) => {
    setActiveTopic(topicId);
  };

  return (
    <section
      id="documents"
      className="documents-section !pt-8 md:!pt-10 !pb-12 bg-white"
    >
      <div className="documents-inner max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Section Heading with Entrance Animation */}
        <motion.div
          className="docx-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionIntro
            eyebrow="DOCUMENT GOVERNANCE"
            title="Centralized Document Ecosystem"
            description="Manage institutional policies and circulars, banking notices, SOPs and guidelines, forms and manuals with structured categorization and version history."
          />
        </motion.div>

        {/* Workspace Preview Stage - Clean, Compact & Theme Matched */}
        <motion.div
          className="docx-stage relative"
          initial={{ opacity: 0, y: 24, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.08,
          }}
        >
          {/* Floating Callout 1: Version Approved with Ambient Floating Animation */}
          <motion.div
            className="docx-callout docx-callout--version"
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => handleSelectTopic("policies")}
            >
              <span className="docx-callout-icon">
                <FileClock />
              </span>
              <span className="callout-text flex flex-col">
                <b>Version 3.2 approved</b>
                <small>Replaces v3.1 across all branches</small>
              </span>
            </motion.div>
          </motion.div>

          {/* Floating Callout 2: Ecosystem Summary with Complementary Ambient Floating Animation */}
          <motion.div
            className="docx-callout docx-callout--library"
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.div
              animate={{ y: [-4, 2, -4] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => handleSelectTopic("all")}
            >
              <span className="docx-callout-icon">
                <Layers className="size-3.5" />
              </span>
              <span className="callout-text flex flex-col">
                <b>Centralized Ecosystem</b>
                <small>248 governed banking documents</small>
              </span>
            </motion.div>
          </motion.div>

          {/* Compact Interactive Workspace Component */}
          <DocumentWorkspace
            activeTopic={activeTopic}
            onSelectTopic={handleSelectTopic}
          />
        </motion.div>

        {/* 5 Ecosystem Topic Feature Pillars at the bottom of Stage (Clean White Theme) */}
        <div className="docx-pillars">
          {ecosystemPillars.map(({ num, id, Icon, title, desc }, index) => {
            const isActive = activeTopic === id;
            return (
              <motion.div
                key={num}
                onClick={() => handleSelectTopic(id)}
                className={isActive ? "docx-pillar--active" : ""}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -2, transition: { duration: 0.15 } }}
                title={`Filter by ${title}`}
              >
                <span className="docx-pillar-num">{num}</span>
                <Icon
                  className={
                    isActive ? "text-gov-accent" : "text-gov-accent/80"
                  }
                />
                <b className="flex items-center gap-1.5">
                  <span>{title}</span>
                  {isActive && (
                    <span className="size-1.5 rounded-full bg-gov-accent shrink-0" />
                  )}
                </b>
                <p>{desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DocumentsSection;
