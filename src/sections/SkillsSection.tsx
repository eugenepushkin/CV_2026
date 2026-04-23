import Section from '../components/common/Section';
import { SKILL_GROUPS, type SkillGroupKey } from '../constants/skills';
import { SECTION_IDS } from '../constants/navigation';
import { resumeData } from '../data/resume';

function SkillsSection() {
  return (
    <Section id={SECTION_IDS.skills} title="Skills">
      <div className="skills-groups">
        {SKILL_GROUPS.map((group, index) => (
          <div
            key={group.key}
            className="card card-hover skill-group-card"
            style={{ animationDelay: `${100 + index * 100}ms` }}
          >
            <h4>{group.label}</h4>
            <div className="tags">
              {resumeData.skills[group.key as SkillGroupKey].map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <h4 className="spoken-title">Spoken languages</h4>
      <p className="spoken">
        {resumeData.spokenLanguages.map((lang) => (
          <span key={lang}>{lang}</span>
        ))}
      </p>
    </Section>
  );
}

export default SkillsSection;
