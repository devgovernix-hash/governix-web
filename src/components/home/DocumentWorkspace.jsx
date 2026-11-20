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

function DocumentWorkspace() {
  return (
    <div className="document-workspace" aria-label="Governix document governance workspace">
      <div className="document-browser">
        <div className="document-browser-top">
          <div>
            <span className="browser-back">
              <ChevronLeft />
            </span>
            <span className="browser-title">Document library</span>
          </div>
          <span className="browser-org">
            <span className="org-avatar org-avatar--small">N</span> Northstar Bank <ChevronDown />
          </span>
        </div>
        <div className="document-browser-body">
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
              return (
                <div
                  className={`category-item${name === "All documents" ? " category-item--active" : ""}`}
                  key={name}
                >
                  <CategoryIcon />
                  <span>{name}</span>
                  <small>{count}</small>
                </div>
              );
            })}
            <div className="category-storage">
              <span>LIBRARY STORAGE</span>
              <div>
                <i />
              </div>
              <small>
                2.4 GB <span>of 10 GB</span>
              </small>
            </div>
          </aside>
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
            {documents.map((doc, index) => (
              <div
                className={`document-row${index === 0 ? " document-row--selected" : ""}`}
                key={doc.name}
              >
                <span className="document-type-icon">
                  <doc.icon />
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
              </div>
            ))}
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
          <aside className="document-detail">
            <div className="detail-top">
              <span>DOCUMENT DETAILS</span>
              <button aria-label="More document options">···</button>
            </div>
            <span className="detail-file">
              <ShieldCheck />
            </span>
            <h4>KYC Verification Policy</h4>
            <p>Compliance · Institution-wide</p>
            <span className="status status--approved">
              <span className="green-dot" /> Approved
            </span>
            <div className="detail-divider" />
            <div className="detail-facts">
              <span>
                Current version<b>3.2</b>
              </span>
              <span>
                Effective from<b>12 Feb 2026</b>
              </span>
              <span>
                Owner<b>Compliance Team</b>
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
                  <b>Version 3.2</b>
                  <small>Approved · 12 Feb 2026</small>
                </span>
                <Check />
              </div>
              <div className="version-line">
                <i />
                <span>
                  <b>Version 3.1</b>
                  <small>Superseded · 08 Nov 2025</small>
                </span>
              </div>
              <div className="version-line">
                <i />
                <span>
                  <b>Version 3.0</b>
                  <small>Superseded · 16 Jul 2025</small>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <div className="document-timeline">
        <div className="timeline-caption">
          <span>POLICY HISTORY</span>
          <b>A clear record of every approved update.</b>
        </div>
        <div className="timeline-track">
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
