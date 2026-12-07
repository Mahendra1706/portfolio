import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { SocialPlatformIcon } from '../ui/PlatformIcons';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="portfolio-section portfolio-section--closing"
      aria-label="Contact"
    >
      <div className="site-container">
        <div className="surface-card contact-closing-card">
          <div className="contact-closing-card__content">
            <span className="section-eyebrow">CONTACT</span>
            <h2 className="contact-closing-card__title">
              {profileData.contactPrompt}
            </h2>
            <p className="contact-closing-card__sub">
              {profileData.location} · {profileData.status}
            </p>

            <div className="contact-closing-card__actions">
              <a
                href={`mailto:${profileData.email}`}
                className="rack-btn rack-btn--primary"
              >
                <Mail size={15} />
                <span>{profileData.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="rack-btn rack-btn--secondary"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>

              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFilename}
                className="rack-btn rack-btn--secondary"
              >
                <Download size={15} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <div className="contact-closing-card__ports">
            <span className="mini-label">Network Switch Endpoints</span>
            <div className="contact-social-list">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.isEmail ? undefined : '_blank'}
                  rel={social.isEmail ? undefined : 'noopener noreferrer'}
                  className="contact-social-pill"
                >
                  <SocialPlatformIcon id={social.id} size={15} />
                  <span>{social.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
