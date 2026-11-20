import { Check, LockKeyhole } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { documents, permissions, accessHierarchy, permissionColumns } from "@/utils/homeData";

function AccessSection() {
  return (
    <>
      <section id="access" className="access-section">
        <div className="access-inner">
          <SectionIntro
            className="access-intro"
            eyebrow="DOCUMENT ACCESS & GOVERNANCE"
            title="Right information. Right people. Right responsibilities."
            description="Visibility follows the organization: from global documents to the people who need them."
          />
          <ol
            className="access-rail"
            aria-label="How document visibility flows through the organization"
          >
            {accessHierarchy.map(({ label, detail, icon: Icon }, index) => (
              <li
                key={label}
                className={`access-node${index === accessHierarchy.length - 1 ? " access-node--final" : ""}`}
              >
                <span className="access-node-icon">
                  <Icon />
                </span>
                <span className="access-node-text">
                  <small>0{index + 1}</small>
                  <b>{label}</b>
                  <em>{detail}</em>
                </span>
              </li>
            ))}
          </ol>
          <div
            className="role-cards"
            role="list"
            aria-label="Role-based access across document categories"
          >
            {permissions.map(({ role, scope, icon: Icon, values }) => {
              const granted = values.filter((value) => value !== "none").length;
              return (
                <article className="role-card" role="listitem" key={role}>
                  <header className="role-card-head">
                    <span className="role-card-icon">
                      <Icon />
                    </span>
                    <span>
                      <b>{role}</b>
                      <small>{scope}</small>
                    </span>
                    <span className="role-card-count">
                      {granted}/{values.length}
                    </span>
                  </header>
                  <div className="role-meter" aria-hidden="true">
                    {values.map((value, index) => (
                      <i
                        key={`${role}-meter-${index}`}
                        className={`role-meter-bar role-meter-bar--${value}`}
                      />
                    ))}
                  </div>
                  <ul className="role-access-list">
                    {values.map((value, index) => (
                      <li key={`${role}-${permissionColumns[index]}`}>
                        <span>{permissionColumns[index]}</span>
                        <span className={`access-pill access-pill--${value}`}>
                          {value === "full" ? (
                            <>
                              <Check /> Full access
                            </>
                          ) : value === "limited" ? (
                            <>
                              <span className="access-pill-dot" /> Limited
                            </>
                          ) : (
                            "Not assigned"
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <p className="access-note">
            <LockKeyhole /> Permissions follow assigned responsibilities — and every change is
            recorded.
          </p>
        </div>
      </section>
    </>
  );
}

export default AccessSection;
