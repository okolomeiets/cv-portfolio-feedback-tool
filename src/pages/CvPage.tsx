import './CvPage.scss';
import { useEffect, useState } from 'react';
import { COMMENTS_LS_KEY } from '../types/comments';
import { cvData } from '../data/cvData';
import CvHeader from '../components/CvHeader';
import CvSection from '../components/CvSection';
import CvExperienceItem from '../components/CvExperienceItem';
import CvEducationItem from '../components/CvEducationItem';
import CommentsSidebar from '../components/CommentsSidebar';
import ReviewModal from '../components/ReviewModal';
import type { CommentItem } from '../types/comments';

export default function CvPage() {
  const { personalInfo } = cvData;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadComments = (): CommentItem[] => {
    const raw = localStorage.getItem(COMMENTS_LS_KEY);
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as CommentItem[]) : [];
    } catch {
      return [];
    }
  };

  const [comments, setComments] = useState<CommentItem[]>(loadComments);

  useEffect(() => {
    localStorage.setItem(COMMENTS_LS_KEY, JSON.stringify(comments));
  }, [comments]);

  const handleSaveComment = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newComment: CommentItem = {
      id: Date.now().toString(),
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    setComments((prev) => [newComment, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div className="cv-layout">
      <main className="cv-layout__main">
        <button
          type="button"
          className="cv-layout__review-btn"
          onClick={() => setIsModalOpen(true)}
        >
          Review
        </button>
        <section className="cv">
          <div className="cv__paper">
            <div className="cv__content">
              <CvHeader
                fullName={personalInfo.fullName}
                organizationName={personalInfo.organizationName}
                location={personalInfo.location}
                email={personalInfo.email}
                phone={personalInfo.phone}
                linkedin={personalInfo.linkedin}
              />

              <CvSection title="Relevant experience">
                {cvData.experience.map((item) => (
                  <CvExperienceItem key={`${item.company}-${item.period.from}`} item={item} />
                ))}
              </CvSection>

              <CvSection title="Education">
                {cvData.education.map((item) => (
                  <CvEducationItem key={`${item.institution}-${item.period.from}`} item={item} />
                ))}
              </CvSection>

              <CvSection title="Extracurricular & Awards">
                {cvData.extracurricular.map((item) => (
                  <div className="cv__item" key={`${item.title}-${item.period.from}`}>
                    <div className="cv__item-dates">
                      {item.period.from} - {item.period.to}
                    </div>

                    <div className="cv__item-content">
                      <div className="cv__item-activity">
                        <span className="cv__item-activity-title">{item.title}</span>
                        <span className="cv__item-activity-organization">{item.organization}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CvSection>

              <CvSection title="Additional Information & Skills">
                <div className="cv__info">
                  <div className="cv__info-row">
                    <div className="cv__info-col--labels">
                      <p className="cv__info-label">Languages:</p>
                      <p className="cv__info-label">Additional Skills:</p>
                    </div>

                    <div className="cv__info-col--values">
                      <p className="cv__info-value">
                        {cvData.skills.languages
                          .map((lang) => `${lang.language} (${lang.level})`)
                          .join(', ')}
                      </p>

                      <p className="cv__info-value">{cvData.skills.additionalSkills.join(', ')}</p>
                    </div>
                  </div>
                </div>
              </CvSection>
            </div>
          </div>
        </section>
      </main>

      <aside className="cv-layout__sidebar">
        <CommentsSidebar comments={comments} />
      </aside>
      {isModalOpen && (
        <ReviewModal onClose={() => setIsModalOpen(false)} onSave={handleSaveComment} />
      )}
    </div>
  );
}
