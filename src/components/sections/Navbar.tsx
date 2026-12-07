import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { profileData } from '../../data/profile';

const navLinks = [
  { label: 'Rack', href: '#rack' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Projects', href: '#projects' },
  { label: 'Exploring', href: '#exploring' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`top-nav ${scrolled ? 'top-nav--scrolled' : ''}`}>
      <div className="site-container top-nav__inner">
        <a href="#rack" className="top-nav__brand">
          <span className="top-nav__dot" aria-hidden="true" />
          <span className="top-nav__os">MAHENDRA.OS</span>
          <span className="top-nav__sep" aria-hidden="true">
            /
          </span>
          <span className="top-nav__name">{profileData.name}</span>
        </a>

        <nav className="top-nav__desktop" aria-label="Primary">
          <ul className="top-nav__links">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="top-nav__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={profileData.resumeUrl}
            download={profileData.resumeFilename}
            className="top-nav__resume-btn"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>
        </nav>

        <div className="top-nav__mobile-controls">
          <a
            href={profileData.resumeUrl}
            download={profileData.resumeFilename}
            className="top-nav__resume-btn"
          >
            <Download size={14} />
            <span>CV</span>
          </a>
          <button
            type="button"
            className="rack-icon-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="top-nav__mobile-drawer">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="top-nav__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
