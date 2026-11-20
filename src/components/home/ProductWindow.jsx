import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronRight,
  FileCheck2,
  FolderOpen,
  KeyRound,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { documents } from "@/utils/homeData";

function ProductWindow() {
  return (
    <div
      className="product-window"
      aria-label="Preview of the Governix institutional knowledge workspace"
    >
      <aside className="workspace-sidebar">
        <div className="workspace-brand">
          <span className="mini-brand-mark">
            <span />
            <span />
            <span />
          </span>
          <span>governix</span>
        </div>
        <div className="workspace-org">
          <span className="org-avatar">N</span>
          <span>
            <b>Northstar Bank</b>
            <small>Institution workspace</small>
          </span>
          <ChevronDown size={14} />
        </div>
        <span className="workspace-label">WORKSPACE</span>
        <div className="workspace-nav workspace-nav--active">
          <Building2 />
          <span>Overview</span>
        </div>
        <div className="workspace-nav">
          <FolderOpen />
          <span>Documents</span>
          <span className="nav-count">248</span>
        </div>
        <div className="workspace-nav">
          <UsersRound />
          <span>Organization</span>
        </div>
        <div className="workspace-nav">
          <KeyRound />
          <span>Access control</span>
        </div>
        <div className="sidebar-spacer" />
        <div className="workspace-user">
          <span className="user-avatar">AM</span>
          <span>
            <b>Alex Morgan</b>
            <small>Organization admin</small>
          </span>
          <ChevronDown size={14} />
        </div>
      </aside>
      <div className="workspace-main">
        <div className="workspace-topbar">
          <div className="breadcrumbs">
            Workspace <ChevronRight /> <b>Overview</b>
          </div>
          <div className="workspace-top-actions">
            <span className="secure-label">
              <ShieldCheck /> Secure workspace
            </span>
            <span className="user-avatar user-avatar--small">AM</span>
          </div>
        </div>
        <div className="workspace-content">
          <div className="workspace-greeting">
            <div>
              <span className="workspace-date">MONDAY, FEBRUARY 16</span>
              <h3>Good morning, Alex</h3>
              <p>Here’s what’s happening across your institution.</p>
            </div>
            <Button className="workspace-add" size="sm">
              <span>+</span> Add document
            </Button>
          </div>
          <div className="overview-stats">
            <div className="stat-cell">
              <span>Governed documents</span>
              <b>248</b>
              <small>
                <span className="stat-positive">
                  <ArrowUpRight /> 12
                </span>{" "}
                added this month
              </small>
              <div className="stat-mini-bars">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="stat-cell">
              <span>Organization branches</span>
              <b>18</b>
              <small>
                <span className="stat-status-dot" /> All reporting
              </small>
              <div className="stat-branch-dots">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="stat-cell">
              <span>Knowledge searches</span>
              <b>1,284</b>
              <small>
                <span className="stat-positive">
                  <ArrowUpRight /> 8.4%
                </span>{" "}
                from last month
              </small>
              <div className="stat-sparkline">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <div className="workspace-lower">
            <div className="recent-documents">
              <div className="workspace-panel-heading">
                <span>
                  <b>Recent documents</b>
                  <small>Latest across your organization</small>
                </span>
                <a href="#documents">
                  View all <ArrowRight />
                </a>
              </div>
              {documents.slice(0, 3).map((doc) => (
                <div className="mini-document" key={doc.name}>
                  <span className="file-symbol">
                    <doc.icon />
                  </span>
                  <span>
                    <b>{doc.name}</b>
                    <small>
                      {doc.category} · v{doc.version}
                    </small>
                  </span>
                  <span
                    className={`status status--${doc.status === "Approved" ? "approved" : "review"}`}
                  >
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="workspace-assistant">
              <span className="assistant-kicker">
                <Sparkles /> KNOWLEDGE ASSISTANT
              </span>
              <h4>Ask your institution’s knowledge.</h4>
              <p>Answers grounded in your approved documents.</p>
              <div className="assistant-prompt">
                What is the latest KYC procedure?
                <ArrowRight />
              </div>
              <div className="assistant-source">
                <FileCheck2 />
                <span>
                  <b>3 verified sources</b>
                  <small>Across your governed library</small>
                </span>
              </div>
            </div>
          </div>
          <div className="workspace-footer">
            <span>
              <span className="green-dot" /> All systems operational
            </span>
            <span>Data updated just now</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductWindow;
