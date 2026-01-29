import type { ReactNode } from 'react';

type CvSectionProps = {
  title: string;
  children: ReactNode;
};

export default function CvSection({ title, children }: CvSectionProps) {
  return (
    <section className="cv-section">
      <h2 className="cv-section__title">{title}</h2>
      {children}
    </section>
  );
}
