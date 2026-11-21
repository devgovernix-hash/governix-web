import { useState, useEffect, useMemo } from "react";
import {
  Bell,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FileClock,
  FileText,
  FolderOpen,
  History,
  RotateCw,
  Search,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "motion/react";

// 5 core ecosystem topics + All documents
export const ECOSYSTEM_TOPICS = [
  {
    id: "all",
    name: "All documents",
    count: "248",
    icon: FolderOpen,
  },
  {
    id: "policies",
    name: "Policies & circulars",
    count: "76",
    icon: FileText,
  },
  {
    id: "notices",
    name: "Banking notices",
    count: "38",
    icon: Bell,
  },
  {
    id: "sops",
    name: "SOPs & guidelines",
    count: "54",
    icon: BookOpen,
  },
  {
    id: "forms",
    name: "Forms & manuals",
    count: "48",
    icon: FileCheck2,
  },
  {
    id: "history",
    name: "Versions & history",
    count: "32",
    icon: History,
  },
];

// Curated banking documents covering all 5 topics
export const ECOSYSTEM_DOCUMENTS = [
  {
    id: "doc-1",
    name: "RBI Master Direction – KYC & CDD Norms",
    topicId: "policies",
    topicName: "Policies & circulars",
    category: "Compliance",
    version: "3.2",
    status: "Approved",
    date: "12 Feb 2026",
    effectiveFrom: "15 Feb 2026",
    owner: "Apex Compliance Desk",
    visibility: "All branches",
    summary:
      "Mandatory customer identification, beneficial ownership threshold verification, and periodic re-KYC requirements under PMLA.",
    history: [
      {
        version: "v3.2",
        status: "Approved",
        date: "12 Feb 2026",
        note: "Lowered beneficial ownership threshold to 10%",
      },
      {
        version: "v3.1",
        status: "Superseded",
        date: "08 Nov 2025",
        note: "Digital video-KYC guidelines added",
      },
    ],
  },
  {
    id: "doc-2",
    name: "Housing Finance & Underwriting Framework",
    topicId: "policies",
    topicName: "Policies & circulars",
    category: "Lending",
    version: "2.4",
    status: "Approved",
    date: "04 Feb 2026",
    effectiveFrom: "10 Feb 2026",
    owner: "Retail Credit Committee",
    visibility: "Lending branches",
    summary:
      "LTV ratio strictly capped at 75% for loans exceeding ₹75 Lakhs, with mandatory dual empaneled valuation above ₹1 Crore.",
    history: [
      {
        version: "v2.4",
        status: "Approved",
        date: "04 Feb 2026",
        note: "Strict 75% LTV ceiling for loans > ₹75 Lakhs",
      },
      {
        version: "v2.3",
        status: "Superseded",
        date: "19 Oct 2025",
        note: "Empaneled dual valuer requirement updated",
      },
    ],
  },
  {
    id: "doc-3",
    name: "Statutory Notice: Overnight Repo Rate Update",
    topicId: "notices",
    topicName: "Banking notices",
    category: "Treasury",
    version: "1.1",
    status: "Approved",
    date: "09 Feb 2026",
    effectiveFrom: "Immediate",
    owner: "Treasury & ALM Cell",
    visibility: "All branches & Forex Desks",
    summary:
      "Statutory notice adjusting external benchmark lending rates (EBLR) following the latest MPC monetary policy resolution.",
    history: [
      {
        version: "v1.1",
        status: "Approved",
        date: "09 Feb 2026",
        note: "External benchmark adjusted by 25 bps",
      },
      {
        version: "v1.0",
        status: "Superseded",
        date: "01 Dec 2025",
        note: "Previous quarter rate notification",
      },
    ],
  },
  {
    id: "doc-4",
    name: "Branch Compliance Notice: High-Risk Re-KYC",
    topicId: "notices",
    topicName: "Banking notices",
    category: "Operations",
    version: "2.0",
    status: "In review",
    date: "02 Feb 2026",
    effectiveFrom: "01 Mar 2026",
    owner: "Internal Audit & Vigilance",
    visibility: "Branch Operations Heads",
    summary:
      "Urgent bulletin enforcing 30-day compliance deadline for high-risk corporate and trust account re-verification before restriction.",
    history: [
      {
        version: "v2.0",
        status: "In review",
        date: "02 Feb 2026",
        note: "Escalation matrices for uncontactable entities",
      },
      {
        version: "v1.5",
        status: "Superseded",
        date: "14 Sep 2025",
        note: "Bi-annual review protocol",
      },
    ],
  },
  {
    id: "doc-5",
    name: "Retail Mortgage Loan Disbursement SOP",
    topicId: "sops",
    topicName: "SOPs & guidelines",
    category: "Lending",
    version: "4.1",
    status: "Approved",
    date: "08 Feb 2026",
    effectiveFrom: "15 Feb 2026",
    owner: "Central Processing Cell",
    visibility: "Mortgage Processing Hubs",
    summary:
      "Standard operational procedure detailing end-to-end mortgage workflow: docket verification, TSR clearance, and staged disbursement.",
    history: [
      {
        version: "v4.1",
        status: "Approved",
        date: "08 Feb 2026",
        note: "Automated digital CERSAI filing verification",
      },
      {
        version: "v4.0",
        status: "Superseded",
        date: "11 Nov 2025",
        note: "Escrow account verification checkpoint added",
      },
    ],
  },
  {
    id: "doc-6",
    name: "Deceased Depositor Locker Settlement Guidelines",
    topicId: "sops",
    topicName: "SOPs & guidelines",
    category: "Operations",
    version: "2.3",
    status: "Approved",
    date: "28 Jan 2026",
    effectiveFrom: "01 Feb 2026",
    owner: "Customer Service Committee",
    visibility: "All Branch Managers",
    summary:
      "Standard operating guidelines for settlement of claims in deceased accounts and locker access with survivor clauses within 15 days.",
    history: [
      {
        version: "v2.3",
        status: "Approved",
        date: "28 Jan 2026",
        note: "15-day turnaround time strictly enforced",
      },
      {
        version: "v2.2",
        status: "Superseded",
        date: "05 Aug 2025",
        note: "Indemnity bond threshold revised to ₹5 Lakhs",
      },
    ],
  },
  {
    id: "doc-7",
    name: "Customer Due Diligence (CDD) Form A-14",
    topicId: "forms",
    topicName: "Forms & manuals",
    category: "Compliance",
    version: "3.0",
    status: "Approved",
    date: "06 Feb 2026",
    effectiveFrom: "10 Feb 2026",
    owner: "KYC Operations Group",
    visibility: "All Branches & Front Desks",
    summary:
      "Standardized multi-page institutional form for beneficial ownership declaration, PEP exposure, and FATCA/CRS self-certification.",
    history: [
      {
        version: "v3.0",
        status: "Approved",
        date: "06 Feb 2026",
        note: "Unified FATCA/CRS section with validation",
      },
      {
        version: "v2.9",
        status: "Superseded",
        date: "20 Oct 2025",
        note: "Udyam registration verification field added",
      },
    ],
  },
  {
    id: "doc-8",
    name: "Branch Vault & Cash Custody Manual",
    topicId: "forms",
    topicName: "Forms & manuals",
    category: "Operations",
    version: "1.7",
    status: "Approved",
    date: "18 Jan 2026",
    effectiveFrom: "01 Feb 2026",
    owner: "Security & Cash Operations",
    visibility: "Vault Officers & Custodians",
    summary:
      "Official operational manual covering dual-key authorization, overnight cash chest retention limits, and unannounced vault audits.",
    history: [
      {
        version: "v1.7",
        status: "Approved",
        date: "18 Jan 2026",
        note: "Electronic smart-lock audit trail standards added",
      },
      {
        version: "v1.6",
        status: "Superseded",
        date: "12 May 2025",
        note: "Emergency overnight retention thresholds revised",
      },
    ],
  },
  {
    id: "doc-9",
    name: "Priority Sector Lending (PSL) Version Lineage Log",
    topicId: "history",
    topicName: "Versions & history",
    category: "Audit Trail",
    version: "4.2",
    status: "Approved",
    date: "11 Feb 2026",
    effectiveFrom: "Immediate",
    owner: "Statutory Audit Cell",
    visibility: "Auditors & Compliance Heads",
    summary:
      "Immutable cross-version audit log tracking every revision, clause differential, regulatory reference, and sanctioning authority timestamp.",
    history: [
      {
        version: "v4.2",
        status: "Approved",
        date: "11 Feb 2026",
        note: "Sub-target adjustments for small and marginal farmers",
      },
      {
        version: "v4.1",
        status: "Superseded",
        date: "15 Dec 2025",
        note: "Renewable energy loan threshold raised to ₹30 Cr",
      },
    ],
  },
];

const PAGE_SIZE = 3; // Keep the table very compact to prevent excessive height

function DocumentWorkspace({ activeTopic = "all", onSelectTopic }) {
  const [selectedTopic, setSelectedTopic] = useState(activeTopic);
  const [selectedDocId, setSelectedDocId] = useState("doc-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  // Sync external topic when changed from parent
  useEffect(() => {
    if (activeTopic) {
      handleTopicChange(activeTopic);
    }
  }, [activeTopic]);

  const handleTopicChange = (topicId) => {
    setSelectedTopic(topicId);
    setCurrentPage(0);
    if (onSelectTopic) onSelectTopic(topicId);

    // Trigger fast, sleek loading scan animation
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 380);
  };

  // Filter documents based on active category & search query
  const allFilteredDocs = useMemo(() => {
    let list = ECOSYSTEM_DOCUMENTS;
    if (selectedTopic !== "all") {
      list = list.filter((doc) => doc.topicId === selectedTopic);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.category.toLowerCase().includes(q) ||
          doc.summary.toLowerCase().includes(q) ||
          doc.topicName.toLowerCase().includes(q),
      );
    }
    return list;
  }, [selectedTopic, searchQuery]);

  // Paginated visible docs (max PAGE_SIZE to keep section height compact)
  const totalPages = Math.ceil(allFilteredDocs.length / PAGE_SIZE) || 1;
  const safePage = Math.min(currentPage, totalPages - 1);
  const visibleDocs = allFilteredDocs.slice(
    safePage * PAGE_SIZE,
    (safePage + 1) * PAGE_SIZE,
  );

  // Keep selectedDoc valid
  const selectedDoc =
    allFilteredDocs.find((d) => d.id === selectedDocId) ??
    visibleDocs[0] ??
    ECOSYSTEM_DOCUMENTS[0];

  const handleRefreshScan = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 450);
  };

  const getDocIcon = (topicId) => {
    switch (topicId) {
      case "policies":
        return FileText;
      case "notices":
        return Bell;
      case "sops":
        return BookOpen;
      case "forms":
        return FileCheck2;
      case "history":
        return History;
      default:
        return FileText;
    }
  };

  return (
    <div
      className="document-workspace"
      aria-label="Governix centralized document ecosystem workspace"
    >
      <div className="document-browser">
        {/* Browser Top Navigation Bar */}
        <div className="document-browser-top">
          <div className="flex items-center gap-2">
            <span className="browser-back">
              <ChevronLeft />
            </span>
            <span className="browser-title">
              Centralized Document Ecosystem
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Ecosystem Sync Status with Pulse Animation */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={handleRefreshScan}
              title="Click to refresh ecosystem scan"
              className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-medium border border-gov-border bg-white cursor-pointer hover:border-gov-accent/50 transition-colors"
            >
              <span className="relative flex size-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full size-1.5 bg-emerald-500" />
              </span>
              <span className="text-gov-secondary">
                {isLoading ? "Scanning..." : "Ecosystem Live · 248 Synced"}
              </span>
              <RotateCw
                className={`size-2.5 text-gov-accent ml-0.5 ${isLoading ? "animate-spin" : ""}`}
              />
            </motion.div>

            <span className="browser-org">
              <span className="org-avatar org-avatar--small">N</span>
              <span>Northstar Bank</span>
              <ChevronDown />
            </span>
          </div>
        </div>

        <div className="document-browser-body">
          {/* Left Category Sidebar: 5 Topics */}
          <aside className="document-categories">
            <span className="category-heading">ECOSYSTEM TOPICS</span>
            {ECOSYSTEM_TOPICS.map((topic) => {
              const CategoryIcon = topic.icon;
              const isActive = selectedTopic === topic.id;
              return (
                <div
                  className={`category-item${isActive ? " category-item--active" : ""} cursor-pointer select-none`}
                  key={topic.id}
                  onClick={() => handleTopicChange(topic.id)}
                >
                  <CategoryIcon
                    className={isActive ? "text-gov-accent" : "text-gov-muted"}
                  />
                  <span className="truncate">{topic.name}</span>
                  <small>{topic.count}</small>
                </div>
              );
            })}

            {/* Storage Meter */}
            <div className="category-storage">
              <span>STORAGE</span>
              <div>
                <motion.i
                  initial={{ width: "0%" }}
                  whileInView={{ width: "38%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                />
              </div>
              <small>
                3.8 GB <span>of 10 GB</span>
              </small>
            </div>
          </aside>

          {/* Center Document Table Panel */}
          <div className="document-list-panel relative overflow-hidden">
            {/* Real-time Scanning Laser Line during Loading */}
            <AnimatePresence>
              {isLoading && (
                <motion.div
                  key="scan-laser"
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  exit={{ opacity: 0 }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.0,
                    ease: "easeInOut",
                  }}
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gov-accent to-transparent z-20 pointer-events-none"
                />
              )}
            </AnimatePresence>

            {/* Heading & Search Bar */}
            <div className="document-list-heading">
              <div>
                <span className="workspace-date">INSTITUTIONAL REPOSITORY</span>
                <h3 className="flex items-center gap-2">
                  <span>
                    {ECOSYSTEM_TOPICS.find((t) => t.id === selectedTopic)
                      ?.name ?? "All documents"}
                  </span>
                  <span>{allFilteredDocs.length}</span>
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="size-3 text-gov-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(0);
                    }}
                    placeholder="Search docs..."
                    className="h-[25px] pl-7 pr-3 text-[10px] font-medium rounded border border-gov-border bg-white text-gov-text placeholder:text-gov-muted focus:outline-none focus:border-gov-accent transition-colors w-[120px] sm:w-[150px]"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-gov-muted hover:text-gov-text"
                    >
                      ×
                    </button>
                  )}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefreshScan}
                  className="hidden sm:inline-flex h-[25px] text-[10px] px-2"
                >
                  <RotateCw
                    className={`size-2.5 ${isLoading ? "animate-spin" : ""}`}
                  />
                  <span>Sync</span>
                </Button>
              </div>
            </div>

            {/* Table Header Controls */}
            <div className="doc-list-controls">
              <span>
                Document Name <ChevronDown />
              </span>
              <span>
                Category <ChevronDown />
              </span>
              <span>
                Status <ChevronDown />
              </span>
              <span>
                Last Updated <ChevronDown />
              </span>
            </div>

            {/* Interactive Document Rows (Max 3 to keep section height compact) */}
            <div className="relative min-h-[140px]">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="skeleton-loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-2 py-2"
                  >
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="h-10 rounded border border-gov-border/60 bg-gov-background/50 p-2 flex items-center gap-2.5 animate-pulse"
                      >
                        <div className="size-5 rounded bg-gov-border/60 shrink-0" />
                        <div className="space-y-1 flex-1">
                          <div className="h-2 bg-gov-border/70 rounded w-1/2" />
                          <div className="h-1.5 bg-gov-border/40 rounded w-1/4" />
                        </div>
                        <div className="h-3.5 bg-gov-border/50 rounded w-12 shrink-0" />
                      </div>
                    ))}
                  </motion.div>
                ) : visibleDocs.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-8 text-gov-muted text-[11px]"
                  >
                    No documents found.
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedTopic + searchQuery + safePage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {visibleDocs.map((doc, index) => {
                      const isSelected = selectedDoc.id === doc.id;
                      const DocIcon = getDocIcon(doc.topicId);
                      return (
                        <div
                          className={`document-row${isSelected ? " document-row--selected" : ""} cursor-pointer select-none`}
                          key={doc.id}
                          onClick={() => setSelectedDocId(doc.id)}
                        >
                          <span className="document-type-icon">
                            <DocIcon className="size-3" />
                          </span>
                          <span className="document-row-name">
                            <b title={doc.name}>{doc.name}</b>
                            <small className="flex items-center gap-1">
                              <span>{doc.topicName}</span>
                              <span className="text-gov-border">·</span>
                              <span className="text-gov-muted">
                                {doc.category}
                              </span>
                            </small>
                          </span>
                          <span className="version-tag">v{doc.version}</span>
                          <span
                            className={`status status--${
                              doc.status === "Approved" ? "approved" : "review"
                            }`}
                          >
                            {doc.status === "Approved" && (
                              <span className="green-dot" />
                            )}
                            {doc.status}
                          </span>
                          <span className="document-updated">{doc.date}</span>
                          <ChevronRight className="row-chevron" />
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pagination Controls */}
            <div className="document-pagination">
              <span>
                Showing{" "}
                <b>
                  {safePage * PAGE_SIZE + 1}–
                  {Math.min((safePage + 1) * PAGE_SIZE, allFilteredDocs.length)}
                </b>{" "}
                of {allFilteredDocs.length} documents
              </span>
              <span className="pagination-buttons">
                <button
                  aria-label="Previous page"
                  disabled={safePage === 0}
                  onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                  className={
                    safePage === 0
                      ? "opacity-40 cursor-not-allowed"
                      : "cursor-pointer"
                  }
                >
                  <ChevronLeft />
                </button>
                <button
                  aria-label="Next page"
                  disabled={safePage >= totalPages - 1}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages - 1, p + 1))
                  }
                  className={
                    safePage >= totalPages - 1
                      ? "opacity-40 cursor-not-allowed"
                      : "cursor-pointer"
                  }
                >
                  <ChevronRight />
                </button>
              </span>
            </div>
          </div>

          {/* Right Document Detail Panel */}
          <aside className="document-detail">
            <div className="detail-top">
              <span className="flex items-center gap-1 text-[8px] font-semibold text-gov-accent">
                <Sparkles className="size-2.5" />
                <span>DOCUMENT METADATA</span>
              </span>
              <button
                aria-label="More document options"
                onClick={handleRefreshScan}
                className="hover:text-gov-accent transition-colors"
                title="Refresh scan"
              >
                ···
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDoc.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <span className="detail-file">
                  {(() => {
                    const SelectedDocIcon = getDocIcon(selectedDoc.topicId);
                    return <SelectedDocIcon className="size-3.5" />;
                  })()}
                </span>
                <h4 className="line-clamp-2" title={selectedDoc.name}>
                  {selectedDoc.name}
                </h4>
                <p>
                  {selectedDoc.topicName} · {selectedDoc.category}
                </p>
                <span
                  className={`status status--${
                    selectedDoc.status === "Approved" ? "approved" : "review"
                  }`}
                >
                  {selectedDoc.status === "Approved" && (
                    <span className="green-dot" />
                  )}
                  {selectedDoc.status}
                </span>

                <div className="detail-divider" />

                <div className="detail-facts">
                  <span>
                    Current version<b>v{selectedDoc.version}</b>
                  </span>
                  <span>
                    Effective date<b>{selectedDoc.effectiveFrom}</b>
                  </span>
                  <span>
                    Desk Owner<b>{selectedDoc.owner}</b>
                  </span>
                  <span>
                    Branch Remit<b>{selectedDoc.visibility}</b>
                  </span>
                </div>

                {/* Compact Version History */}
                <div className="version-history">
                  <span className="version-heading">
                    <FileClock className="size-2.5 text-gov-accent" />
                    <span>VERSION LINEAGE</span>
                  </span>
                  {selectedDoc.history.slice(0, 2).map((hist) => (
                    <div
                      key={hist.version}
                      className="version-line"
                      title={hist.note}
                    >
                      <i />
                      <span className="min-w-0 flex-1">
                        <b>Version {hist.version}</b>
                        <small className="truncate block">{hist.note}</small>
                      </span>
                      {hist.status === "Approved" && (
                        <Check className="size-2.5 text-emerald-600" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>

      {/* Bottom Policy History Timeline Dynamic to Selected Document */}
      <div className="document-timeline">
        <div className="timeline-caption">
          <span>CENTRALIZED AUDIT</span>
          <b>Active Lineage: {selectedDoc.name}</b>
        </div>
        <div className="timeline-track relative">
          {selectedDoc.history.map((hist, idx) => (
            <div
              key={hist.version}
              className={`timeline-event${
                idx === 0 ? " timeline-event--active" : ""
              }`}
            >
              <span />
              <b>
                {hist.version} · {hist.status}
              </b>
              <small>{hist.date}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DocumentWorkspace;
