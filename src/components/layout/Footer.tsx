import { FaGithub } from 'react-icons/fa';
import { FOOTER_LINK } from '../../constants/navigation';

type FooterProps = {
  fullName: string;
};

function Footer({ fullName }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          {new Date().getFullYear()} - {fullName}
        </span>
        <a href={FOOTER_LINK} target="_blank" rel="noreferrer" className="footer-link">
          <FaGithub aria-hidden="true" />
          GitHub
        </a>
      </div>
    </footer>
  );
}

export default Footer;
