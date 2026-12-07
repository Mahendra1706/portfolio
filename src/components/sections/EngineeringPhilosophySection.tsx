import { profileData } from '../../data/profile';

export default function EngineeringPhilosophySection() {
  return (
    <section
      id="philosophy"
      className="portfolio-section"
      aria-label="Engineering Philosophy"
    >
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">ENGINEERING PHILOSOPHY</span>
            <h2 className="section-title">How I approach systems and software.</h2>
          </div>
          <p className="section-lead">
            {profileData.aboutIntro[0]} {profileData.aboutIntro[1]}
          </p>
        </div>

        <div className="philosophy-grid">
          {profileData.engineeringPhilosophy.map((item, idx) => (
            <article key={item.title} className="surface-card philosophy-card">
              <span className="philosophy-card__index">
                0{idx + 1}
              </span>
              <h3 className="philosophy-card__title">{item.title}</h3>
              <p className="philosophy-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
