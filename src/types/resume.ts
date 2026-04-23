export type ExperienceItem = {
  role: string;
  project: string;
  period: string;
  points: string[];
};

export type ResumeData = {
  name: string;
  title: string;
  roleLabel: string;
  subtitle: string;
  about: string;
  company: {
    name: string;
    location: string;
    period: string;
  };
  experience: ExperienceItem[];
  skills: {
    frontend: string[];
    tools: string[];
    languages: string[];
  };
  spokenLanguages: string[];
  education: {
    university: string;
    faculty: string;
    period: string;
  };
  contacts: {
    email: string;
    phone: string;
    linkedin: string;
    telegram: string;
    github: string;
  };
};
