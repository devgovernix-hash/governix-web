import { useState } from "react";
import {
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FileClock,
  FolderOpen,
  Search,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { documents } from "@/utils/homeData";
import { motion, AnimatePresence } from "motion/react";

function DocumentWorkspace() {
  const [selectedDocIndex, setSelectedDocIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All documents");

  const selectedDoc = documents[selectedDocIndex] ?? documents[0];

  return (
    <div
      className="document-workspace"
      aria-label="Governix document governance workspace"
    >
      <div className="document-browser">
        {/* Browser Top Navigation Bar */}
        <div className="document-browser-top">
          <div>
            <span className="browser-back">
              <ChevronLeft />
            </span>
            <span className="browser-title">Document library</span>
          </div>
          <span className="browser-org">
            <span className="org-avatar org-avatar--small">N</span> Northstar
            Bank <ChevronDown />
          </span>
        </div>

        <div className="document-browser-body">
          {/* Left Category Sidebar */}
          <aside className="document-categories">
            <span className="category-heading">LIBRARY</span>
            {[
              ["All documents", "248", FolderOpen],
              ["Compliance", "42", ShieldCheck],
              ["Operations", "86", Building2],
              ["Lending", "31", FileCheck2],
              ["People & HR", "24", UsersRound],
            ].map(([name, count, Icon]) => {
              const CategoryIcon = Icon;
              const isActive = selectedCategory === name;
              return (
                <div
                  className={`category-item${isActive ? " category-item--active" : ""} cursor-pointer`}
                  key={name}
                  onClick={() => setSelectedCategory(name)}
                >
                  <CategoryIcon />
                  <span>{name}</span>
                  <small>{count}</small>
                </div>
              );
            })}

            {/* Storage Meter with Animated Progress */}
            <div className="category-storage">
              <span>LIBRARY STORAGE</span>
              <div>
                <motion.i
                  initial={{ width: "0%" }}
                  whileInView={{ width: "28%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                />
              </div>
              <small>
                2.4 GB <span>of 10 GB</span>
              </small>
            </div>
          </aside>

          {/* Center Document Table Panel */}
          <div className="document-list-panel">
            <div className="document-list-heading">
              <div>
                <span className="workspace-date">INSTITUTION-WIDE LIBRARY</span>
                <h3>
                  All documents <span>248</span>
                </h3>
              </div>
              <Button variant="outline" size="sm">
                <Search /> Search library
              </Button>
            </div>

            <div className="doc-list-controls">
              <span>
                Name <ChevronDown />
              </span>
              <span>
                Category <ChevronDown />
              </span>
              <span>
                Status <ChevronDown />
              </span>
              <span>
                Last updated <ChevronDown />
              </span>
            </div>

            {/* Interactive Document Rows with Entrance Animation */}
            {documents.map((doc, index) => {
              const isSelected = selectedDocIndex === index;
              const DocIcon = doc.icon;
              return (
                <motion.div
                  className={`document-row${isSelected ? " document-row--selected" : ""} cursor-pointer`}
                  key={doc.name}
                  onClick={() => setSelectedDocIndex(index)}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.38,
                    delay: 0.12 + index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 2, transition: { duration: 0.15 } }}
                >
                  <span className="document-type-icon">
                    <DocIcon />
                  </span>
                  <span className="document-row-name">
                    <b>{doc.name}</b>
                    <small>{doc.category}</small>
                  </span>
                  <span className="version-tag">v{doc.version}</span>
                  <span
                    className={`status status--${doc.status === "Approved" ? "approved" : "review"}`}
                  >
                    {doc.status}
                  </span>
                  <span className="document-updated">{doc.date}</span>
                  <ChevronRight className="row-chevron" />
                </motion.div>
              );
            })}

            <div className="document-pagination">
              <span>
                Showing <b>1–4</b> of 248 documents
              </span>
              <span className="pagination-buttons">
                <button aria-label="Previous page">
                  <ChevronLeft />
                </button>
                <button aria-label="Next page">
                  <ChevronRight />
                </button>
              </span>
            </div>
          </div>

          {/* Right Document Detail Panel */}
          <aside className="document-detail">
            <div className="detail-top">
              <span>DOCUMENT DETAILS</span>
              <button aria-label="More document options">···</button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDoc.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <span className="detail-file">
                  {(() => {
                    const SelectedDocIcon = selectedDoc.icon;
                    return <SelectedDocIcon />;
                  })()}
                </span>
                <h4>{selectedDoc.name}</h4>
                <p>{selectedDoc.category} · Institution-wide</p>
                <span
                  className={`status status--${selectedDoc.status === "Approved" ? "approved" : "review"}`}
                >
                  {selectedDoc.status === "Approved" && (
                    <span className="green-dot" />
                  )}
                  {selectedDoc.status}
                </span>

                <div className="detail-divider" />

                <div className="detail-facts">
                  <span>
                    Current version<b>{selectedDoc.version}</b>
                  </span>
                  <span>
                    Effective from<b>{selectedDoc.date}</b>
                  </span>
                  <span>
                    Owner<b>{selectedDoc.category} Team</b>
                  </span>
                  <span>
                    Visibility<b>All branches</b>
                  </span>
                </div>

                <div className="version-history">
                  <span className="version-heading">
                    <FileClock /> VERSION HISTORY
                  </span>
                  <div className="version-line">
                    <i />
                    <span>
                      <b>Version {selectedDoc.version}</b>
                      <small>
                        {selectedDoc.status} · {selectedDoc.date}
                      </small>
                    </span>
                    <Check />
                  </div>
                  <div className="version-line">
                    <i />
                    <span>
                      <b>Version {(parseFloat(selectedDoc.version) - 0.1).toFixed(1)}</b>
                      <small>Superseded · Prior cycle</small>
                    </span>
                  </div>
                  <div className="version-line">
                    <i />
                    <span>
                      <b>Version {(parseFloat(selectedDoc.version) - 0.2).toFixed(1)}</b>
                      <small>Superseded · Archive</small>
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>

      {/* Bottom Policy History Timeline */}
      <div className="document-timeline">
        <div className="timeline-caption">
          <span>POLICY HISTORY</span>
          <b>A clear record of every approved update.</b>
        </div>
        <div className="timeline-track relative">
          <div className="timeline-event timeline-event--active">
            <span />
            <b>v3.2 · Current</b>
            <small>12 Feb 2026</small>
          </div>
          <div className="timeline-event">
            <span />
            <b>v3.1 · Superseded</b>
            <small>08 Nov 2025</small>
          </div>
          <div className="timeline-event">
            <span />
            <b>v3.0 · Superseded</b>
            <small>16 Jul 2025</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DocumentWorkspace;
