import React from "react";
import "./SoftwareSkill.scss";
import {skillsSection} from "../../portfolio";

function SkillIcon({skill}) {
  return (
    <li className="software-skill-inline" name={skill.skillName}>
      {skill.svgIcon ? (
        <img
          src={skill.svgIcon}
          alt={skill.skillName}
          className="skill-svg-icon"
        />
      ) : (
        <i className={skill.fontAwesomeClassname}></i>
      )}
      <p>{skill.skillName}</p>
    </li>
  );
}

export default function SoftwareSkill() {
  const skillRows = Array.isArray(skillsSection.softwareSkills[0])
    ? skillsSection.softwareSkills
    : [skillsSection.softwareSkills];

  return (
    <div>
      <div className="software-skills-main-div">
        {skillRows.map((row, rowIndex) => (
          <ul key={rowIndex} className="dev-icons">
            {row.map((skill, i) => (
              <SkillIcon key={`${rowIndex}-${i}`} skill={skill} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
