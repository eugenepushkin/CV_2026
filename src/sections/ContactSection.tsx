import Section from '../components/common/Section';
import { SECTION_IDS } from '../constants/navigation';
import { resumeData } from '../data/resume';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

function ContactSection() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <Section id={SECTION_IDS.contacts} title="Contact">
      <div className="contacts-grid">
        <div className="contact-email-row card-hover">
          <a href={`mailto:${resumeData.contacts.email}`}>
            Email: {resumeData.contacts.email}
          </a>
          <button
            className="btn btn-secondary btn-inline"
            type="button"
            onClick={() => copy(resumeData.contacts.email)}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <a className="card-hover" href={`tel:${resumeData.contacts.phone}`}>
          Phone: {resumeData.contacts.phone}
        </a>
        <a
          className="card-hover"
          href={`https://${resumeData.contacts.linkedin}`}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn: {resumeData.contacts.linkedin}
        </a>
        <a
          className="card-hover"
          href={`https://t.me/${resumeData.contacts.telegram.slice(1)}`}
          target="_blank"
          rel="noreferrer"
        >
          Telegram: {resumeData.contacts.telegram}
        </a>
      </div>
    </Section>
  );
}

export default ContactSection;
