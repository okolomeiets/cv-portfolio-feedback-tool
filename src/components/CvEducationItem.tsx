type EducationItem = {
  period: { from: string; to: string };
  institution: string;
  location: string;
  degree: string;
  details: string[];
};

type Props = { item: EducationItem };

export default function CvEducationItem({ item }: Props) {
  const { period, institution, location, degree, details } = item;

  return (
    <div className="cv__item">
      <div className="cv__item-dates">
        {period.from} - {period.to}
      </div>

      <div className="cv__item-content">
        <div className="cv__item-institution">
          <span className="cv__item-institution-name">{institution}</span>
          <span className="cv__item-institution-location">{location}</span>
        </div>

        <p className="cv__item-degree">{degree}</p>
        <ul className="cv__item-description">
          {details.map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
