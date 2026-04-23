import Section from '../components/common/Section';
import { SECTION_IDS } from '../constants/navigation';
import { resumeData } from '../data/resume';

function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} title="About">
      <p>{resumeData.about}</p>
    </Section>
  );
}

export default AboutSection;
