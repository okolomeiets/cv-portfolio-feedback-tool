type CvHeaderProps = {
  fullName: string;
  organizationName: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
};

export default function CvHeader({
  fullName,
  organizationName,
  location,
  email,
  phone,
  linkedin,
}: CvHeaderProps) {
  return (
    <header className="cv-header">
      <h1 className="cv-header__name">{fullName}</h1>
      <p className="cv-header__meta">
        {organizationName}
        <span className="cv-header__meta-divider">-</span>
        {location}
        <a href={`mailto:${email}`}>
          <span className="cv-header__meta-divider">|</span>
          {email}
        </a>
        <span className="cv-header__meta-divider">|</span>
        {phone}
        <a href={linkedin} target="_blank" rel="noreferrer">
          <span className="cv-header__meta-divider">|</span>
          {linkedin.replace('https://', '')}
        </a>
      </p>
    </header>
  );
}
