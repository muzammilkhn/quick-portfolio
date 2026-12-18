import React, {useContext} from "react";
import "./Progress.scss";
import {techStack} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

const proficiencyIcons = {
  mobile: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M11 18.5h2" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 4.6c-.9-1.2-2.7-1.5-3.9-.6C6.8 3.2 5.2 4.4 5.2 6.2 4 6.8 3.3 8.1 3.5 9.5c-1 0.8-1.2 2.3-.4 3.3-.6 1.1-.2 2.5.9 3.1.2 1.5 1.6 2.6 3.1 2.4.7.9 2.1 1.1 3.1.4" />
      <path d="M12 4.6c.9-1.2 2.7-1.5 3.9-.6 1.3-.8 2.9.4 2.9 2.2 1.2.6 1.9 1.9 1.7 3.3 1 .8 1.2 2.3.4 3.3.6 1.1.2 2.5-.9 3.1-.2 1.5-1.6 2.6-3.1 2.4-.7.9-2.1 1.1-3.1.4" />
      <path d="M12 5.2v13.4" />
      <path d="M8.4 9.1c1.1.5 2.3.5 3.4 0" />
      <path d="M12.2 12.4c1.2.6 2.6.5 3.6-.2" />
      <path d="M8.6 15.4c1 .4 2.1.3 3-.2" />
      <path d="M15.4 8.8h1.8" />
      <path d="M7.2 12.2H5.6" />
    </svg>
  ),
  rag: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <ellipse cx="12" cy="6" rx="7.2" ry="2.6" />
      <path d="M4.8 6v4.2c0 1.4 3.2 2.6 7.2 2.6s7.2-1.2 7.2-2.6V6" />
      <path d="M4.8 10.2v4.2c0 1.4 3.2 2.6 7.2 2.6s7.2-1.2 7.2-2.6v-4.2" />
      <path d="M4.8 14.4V18c0 1.4 3.2 2.6 7.2 2.6s7.2-1.2 7.2-2.6v-3.6" />
    </svg>
  ),
  backend: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="4" width="17" height="6.2" rx="1.4" />
      <rect x="3.5" y="13.8" width="17" height="6.2" rx="1.4" />
      <path d="M7 7.1h.01" />
      <path d="M7 16.9h.01" />
      <path d="M10.2 7.1H17" />
      <path d="M10.2 16.9H17" />
    </svg>
  )
};

export default function StackProgress() {
  const {isDark} = useContext(StyleContext);

  if (!techStack.viewSkillBars) {
    return null;
  }

  return (
    <Fade bottom duration={1000} distance="20px">
      <section
        id="proficiency"
        className={
          isDark
            ? "proficiency-section proficiency-section-dark"
            : "proficiency-section"
        }
      >
        <h1
          className={isDark ? "dark-mode skills-heading" : "skills-heading"}
        >
          {techStack.title || "Technical Proficiency"}
        </h1>
        {techStack.subtitle && (
          <p
            className={
              isDark
                ? "dark-mode subTitle skills-text-subtitle proficiency-subtitle"
                : "subTitle skills-text-subtitle proficiency-subtitle"
            }
          >
            {techStack.subtitle}
          </p>
        )}
        <div className="proficiency-grid">
          {techStack.experience.map((item, i) => (
            <article className="proficiency-card" key={i}>
              <span className="proficiency-icon">
                {proficiencyIcons[item.icon] || proficiencyIcons.mobile}
              </span>
              <h2 className="proficiency-card-title">{item.title}</h2>
              <span
                className={`proficiency-badge proficiency-badge-${
                  item.tone || "advanced"
                }`}
              >
                {item.level}
              </span>
              <p className="proficiency-skills">{item.skills.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>
    </Fade>
  );
}
