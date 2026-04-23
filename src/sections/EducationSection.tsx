import Section from '../components/common/Section';
import { SECTION_IDS } from '../constants/navigation';
import { resumeData } from '../data/resume';

function EducationSection() {
  return (
    <Section id={SECTION_IDS.education} title="Education">
      <div className="card card-hover">
        <h4>{resumeData.education.university}</h4>
        <p>{resumeData.education.faculty}</p>
        <p className="card-period">{resumeData.education.period}</p>
      </div>
    </Section>
  );
}

export default EducationSection;
