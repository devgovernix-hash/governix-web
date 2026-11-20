import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  FileCheck2,
  FileClock,
  FileText,
  LockKeyhole,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { documents } from "@/utils/homeData";

function AssistantWorkspace() {
  return (
    <div
      className="assistant-workspace"
      aria-label="Example of a cited answer from Governix Knowledge Assistant"
    >
      <aside className="assistant-library">
        <div className="assistant-library-head">
          <span className="assistant-logo">
            <Sparkles />
          </span>
          <span>
            <b>Knowledge</b>
            <small>Institution search</small>
          </span>
          <button aria-label="Open assistant menu">···</button>
        </div>
        <div className="assistant-search">
          <Search /> Search knowledge
        </div>
        <span className="library-section-title">YOUR WORKSPACE</span>
        <div className="library-link library-link--active">
          <MessageSquareText /> Ask a question
        </div>
        <div className="library-link">
          <FileClock /> Recent searches <span>6</span>
        </div>
        <div className="library-link">
          <FileCheck2 /> Saved answers <span>3</span>
        </div>
        <div className="assistant-library-bottom">
          <ShieldCheck />
          <span>
            <b>Access-controlled</b>
            <small>Only your permitted documents</small>
          </span>
        </div>
      </aside>
      <div className="conversation-panel">
        <div className="conversation-header">
          <div>
            <span className="workspace-date">NORTHSTAR BANK · INSTITUTIONAL KNOWLEDGE</span>
            <h3>Ask Governix</h3>
          </div>
          <span className="secure-label">
            <LockKeyhole /> Private to your role
          </span>
        </div>
        <div className="conversation-body">
          <div className="question-row">
            <span className="user-avatar">AM</span>
            <div>
              <span className="conversation-author">
                Alex Morgan <small>Organization Admin</small>
              </span>
              <p>What is the latest approved KYC verification procedure?</p>
            </div>
          </div>
          <div className="answer-row">
            <span className="answer-icon">
              <Sparkles />
            </span>
            <div className="answer-content">
              <span className="conversation-author">
                Governix{" "}
                <small>
                  <span className="green-dot" /> Answer grounded in your library
                </small>
              </span>
              <p>
                Complete the required customer identity validation steps before account activation.
                Follow the latest approved verification requirements and record the outcome in
                accordance with your institution’s procedure.
              </p>
              <span className="answer-note">
                <CircleCheck /> Based on approved institutional guidance
              </span>
              <div className="source-card">
                <div className="source-card-header">
                  <span>
                    <FileCheck2 /> SOURCE REFERENCE
                  </span>
                  <span className="status status--approved">Approved</span>
                </div>
                <div className="source-card-body">
                  <span className="source-file-icon">
                    <FileText />
                  </span>
                  <span>
                    <b>KYC Verification Procedure</b>
                    <small>Compliance · Version 3.2 · Page 14</small>
                  </span>
                  <Button variant="outline" size="sm">
                    View source <ArrowUpRight />
                  </Button>
                </div>
                <div className="source-card-footer">
                  <ShieldCheck /> You have access to this document{" "}
                  <span>
                    <ArrowRight />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="conversation-input">
          <span>Ask about your institution’s knowledge…</span>
          <span className="input-send">
            <ArrowUpRight />
          </span>
        </div>
        <div className="conversation-disclaimer">
          <LockKeyhole /> Answers are generated from documents you are authorized to access.
        </div>
      </div>
    </div>
  );
}

export default AssistantWorkspace;
