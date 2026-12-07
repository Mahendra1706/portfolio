import { GraduationCap, MapPin } from 'lucide-react';
import { experienceData } from '../../data/experience';

export default function EducationExperienceSection() {
  return (
    <section
      id="education"
      className="portfolio-section"
      aria-label="Education and Career Timeline"
    >
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">EXPERIENCE & EDUCATION</span>
            <h2 className="section-title">Academic foundation & engineering timeline.</h2>
          </div>
          <div className="status-pill-inline">
            <span className="status-pulse" aria-hidden="true" />
            <span>{experienceData.currentStatus}</span>
          </div>
        </div>

        <div className="education-timeline-layout">
          <div className="surface-card edu-spotlight">
            <div className="edu-spotlight__icon">
              <GraduationCap size={20} />
            </div>
            <span className="edu-spotlight__year">
              {experienceData.education.graduationYear}
            </span>
            <h3 className="edu-spotlight__degree">
              {experienceData.education.degree}
            </h3>
            <p className="edu-spotlight__school">
              {experienceData.education.institution}
            </p>
            <p className="edu-spotlight__loc">
              <MapPin size={13} />
              {experienceData.education.location}
            </p>
            <p className="edu-spotlight__notes">{experienceData.education.notes}</p>
          </div>

          <div className="surface-card timeline-card-wrap">
            <div className="timeline-list">
              {experienceData.timeline.map((entry) => (
                <div key={entry.id} className="timeline-item">
                  <div className="timeline-item__period">{entry.period}</div>
                  <div className="timeline-item__title">{entry.title}</div>
                  <div className="timeline-item__org">{entry.organization}</div>
                  <p className="timeline-item__desc">{entry.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
