import { resumeData } from '../data/resume';

export const SECTION_IDS = {
  about: 'about',
  experience: 'experience',
  skills: 'skills',
  education: 'education',
  contacts: 'contacts',
} as const;

export const NAV_ITEMS = [
  { id: SECTION_IDS.about, label: 'About' },
  { id: SECTION_IDS.experience, label: 'Experience' },
  { id: SECTION_IDS.skills, label: 'Skills' },
  { id: SECTION_IDS.education, label: 'Education' },
  { id: SECTION_IDS.contacts, label: 'Contact' },
] as const;

export const FOOTER_LINK = `https://${resumeData.contacts.github}`;
