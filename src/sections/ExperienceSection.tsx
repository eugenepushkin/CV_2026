import Section from '../components/common/Section';
import { SECTION_IDS } from '../constants/navigation';
import { resumeData } from '../data/resume';

function ExperienceSection() {
  return (
    <Section id={SECTION_IDS.experience} title="Experience">
      <p className="section-meta">
        {resumeData.company.name} ({resumeData.company.location}) -{' '}
        {resumeData.company.period}
      </p>
      <div className="timeline">
        {resumeData.experience.map((item, index) => (
          <article
            key={item.period}
            className="timeline-item"
            style={{ animationDelay: `${120 + index * 110}ms` }}
          >
            <div className="timeline-dot" />
            <div className="card card-hover">
              <p className="card-period">{item.period}</p>
              <h4>{item.role}</h4>
              <p className="card-project">{item.project}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default ExperienceSection;
