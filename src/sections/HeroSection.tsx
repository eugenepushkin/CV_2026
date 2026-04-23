import { SECTION_IDS } from '../constants/navigation';
import { resumeData } from '../data/resume';
import profilePhoto from '../assets/profile-photo.png';

function HeroSection() {
  return (
    <section id="hero" className="hero reveal is-visible">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-content">
          <p className="hero-kicker">{resumeData.roleLabel}</p>
          <h1>{resumeData.name}</h1>
          <h2>{resumeData.title}</h2>
          <p className="hero-subtitle">{resumeData.subtitle}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={`#${SECTION_IDS.contacts}`}>
              Contact me
            </a>
            <a
              className="btn btn-secondary"
              href="/resume.pdf?v=2"
              target="_blank"
              rel="noreferrer"
            >
              Download resume
            </a>
          </div>
        </div>
        <div className="hero-photo-wrap">
          <img src={profilePhoto} alt="Yauheni Pushkin portrait" className="hero-photo" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
