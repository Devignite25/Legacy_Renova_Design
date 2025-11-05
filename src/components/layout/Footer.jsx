import { Link } from 'react-router-dom'
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from 'react-icons/fa'
import { COMPANY_INFO, NAVIGATION_LINKS } from '../../config/constants'
import { getAssetPath } from '../../utils/getAssetPath'
import './Footer.css'

/**
 * Footer Component
 *
 * Site footer with contact info, navigation, and social links
 */

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-column">
            <div className="footer-logo">
              <img src={getAssetPath('assets/logo.png')} alt={COMPANY_INFO.name} />
              <h3>{COMPANY_INFO.name}</h3>
            </div>
            <p className="footer-tagline">{COMPANY_INFO.tagline}</p>
            <p className="footer-description">
              Premium renovation and remodeling services in Jacksonville, Florida.
              Transform your space with luxury craftsmanship made simple.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-column">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <FaPhone />
                <a href={COMPANY_INFO.phoneLink}>{COMPANY_INFO.phoneDisplay}</a>
              </li>
              <li>
                <FaEnvelope />
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </li>
              <li>
                <FaMapMarkerAlt />
                <span>
                  {COMPANY_INFO.location.city}, {COMPANY_INFO.location.state}
                </span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="footer-column">
            <h4 className="footer-title">Business Hours</h4>
            <ul className="footer-hours">
              <li>{COMPANY_INFO.hours.weekdays}</li>
              <li>{COMPANY_INFO.hours.weekends}</li>
              <li>{COMPANY_INFO.hours.sunday}</li>
            </ul>
            {/* Social Media - Show when links are added */}
            {(COMPANY_INFO.social.facebook ||
              COMPANY_INFO.social.instagram ||
              COMPANY_INFO.social.linkedin) && (
              <div className="footer-social">
                {COMPANY_INFO.social.facebook && (
                  <a
                    href={COMPANY_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <FaFacebook />
                  </a>
                )}
                {COMPANY_INFO.social.instagram && (
                  <a
                    href={COMPANY_INFO.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                  </a>
                )}
                {COMPANY_INFO.social.linkedin && (
                  <a
                    href={COMPANY_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
