import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  GitBranch,
  Globe2,
  Network,
  UsersRound,
} from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { orgRoles, orgBranches } from "@/utils/homeData";

function OrganizationSection() {
  const [activeRole, setActiveRole] = useState(1);
  const currentRole = orgRoles[activeRole] ?? orgRoles[0];
  const lvl = (index) => (activeRole === index ? " orgx-level--active" : "");
  return (
    <>
      <section id="organization" className="organization-section">
        <div className="organization-inner orgx-layout">
          <div className="orgx-side">
            <SectionIntro
              eyebrow="ORGANIZATION & RESPONSIBILITY"
              title="One connected structure across every level of your institution."
              description="A clear hierarchy brings people, branches and institutional knowledge into alignment. Choose a role to see where it sits."
            />
            <div className="orgx-roles" role="tablist" aria-label="Institution roles">
              {orgRoles.map(({ level, title, scope, icon: Icon }, index) => (
                <button
                  key={title}
                  type="button"
                  role="tab"
                  aria-selected={activeRole === index}
                  className={`orgx-role${activeRole === index ? " orgx-role--active" : ""}`}
                  onClick={() => setActiveRole(index)}
                >
                  <span className="orgx-role-level">{level}</span>
                  <span className="orgx-role-icon">
                    <Icon />
                  </span>
                  <span className="orgx-role-copy">
                    <b>{title}</b>
                    <small>{scope}</small>
                  </span>
                  <ChevronRight className="orgx-role-arrow" />
                </button>
              ))}
            </div>
            <a className="text-link" href="#access">
              Explore document access <ArrowRight />
            </a>
          </div>
          <div className="orgx-canvas" aria-label="Institution hierarchy chart">
            <div className="orgx-canvas-top">
              <span>
                <Network /> NORTHSTAR BANK · LIVE STRUCTURE
              </span>
              <span>4 LEVELS</span>
            </div>
            <div className="orgx-chart">
              <div className={`orgx-level orgx-node orgx-node--master${lvl(0)}`}>
                <span className="orgx-node-icon">
                  <Globe2 />
                </span>
                <span>
                  <b>Governix platform</b>
                  <small>Master Admin</small>
                </span>
              </div>
              <span className="orgx-stem" />
              <div className={`orgx-level orgx-node orgx-node--org${lvl(1)}`}>
                <span className="orgx-node-icon">
                  <Building2 />
                </span>
                <span>
                  <b>Northstar Bank</b>
                  <small>Organization Admin</small>
                </span>
              </div>
              <span className="orgx-stem" />
              <div className="orgx-branches">
                {orgBranches.map(({ name, teams }) => (
                  <div className="orgx-branch" key={name}>
                    <div className={`orgx-level orgx-node orgx-node--branch${lvl(2)}`}>
                      <span className="orgx-node-icon">
                        <GitBranch />
                      </span>
                      <span>
                        <b>{name}</b>
                        <small>Branch Manager</small>
                      </span>
                    </div>
                    <span className="orgx-stem orgx-stem--short" />
                    <div className={`orgx-level orgx-teams${lvl(3)}`}>
                      {teams.map((team) => (
                        <span key={team}>
                          <UsersRound /> {team}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="orgx-detail" aria-live="polite">
              <div className="orgx-detail-head">
                <span className="orgx-detail-level">LEVEL {currentRole.level}</span>
                <b>{currentRole.title}</b>
                <p>{currentRole.text}</p>
              </div>
              <ul>
                {currentRole.duties.map((duty) => (
                  <li key={duty}>
                    <Check /> {duty}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default OrganizationSection;
