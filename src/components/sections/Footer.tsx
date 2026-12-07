import { profileData } from '../../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-container site-footer__inner">
        <span>
          © {year} {profileData.name}
        </span>
        <span className="site-footer__tagline">{profileData.footerTagline}</span>
      </div>
    </footer>
  );
}
