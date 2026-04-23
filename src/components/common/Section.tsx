import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

function Section({ id, title, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`section reveal ${className}`.trim()}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default Section;
