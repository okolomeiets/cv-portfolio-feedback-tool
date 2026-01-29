type ExperienceItem = {
  period: { from: string; to: string };
  company: string;
  location: string;
  position: string;
  responsibilities: string[];
};

type Props = { item: ExperienceItem };

export default function CvExperienceItem({ item }: Props) {
  const { period, company, location, position, responsibilities } = item;

  return (
    <div className="cv__item">
      <div className="cv__item-dates">
        {period.from} - {period.to}
      </div>

      <div className="cv__item-content">
        <div className="cv__item-company">
          <span className="cv__item-company-name">{company}</span>
          <span className="cv__item-company-location">{location}</span>
        </div>

        <p className="cv__item-role">{position}</p>

        <ul className="cv__item-list">
          {responsibilities.map((text) => (
            <li key={text} className="cv__item-list-item">
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
