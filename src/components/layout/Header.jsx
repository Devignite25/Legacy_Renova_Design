import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes, FaPhone } from 'react-icons/fa'
import { COMPANY_INFO, NAVIGATION_LINKS } from '../../config/constants'
import { getAssetPath } from '../../utils/getAssetPath'
import Button from '../common/Button'
import './Header.css'

/**
 * Header Component
 *
 * Main navigation header with logo, menu, and CTA button
 * Features sticky header and mobile responsive menu
 */

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Handle scroll effect for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when clicking a link
  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="header-logo" onClick={handleLinkClick}>
            <img src={getAssetPath('assets/logo.png')} alt={COMPANY_INFO.name} />
            <span className="logo-text">{COMPANY_INFO.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="header-nav desktop-nav">
            {NAVIGATION_LINKS.map((link) => (
              <Link key={link.path} to={link.path} className="nav-link">
                {t(link.label)}
              </Link>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="language-switcher">
            <button onClick={() => i18n.changeLanguage('en')}>🇺🇸 EN</button>
            <button onClick={() => i18n.changeLanguage('es')}>🇪🇸 ES</button>
          </div>

          {/* CTA Button - Desktop */}
          <div className="header-cta desktop-cta">
            <Button variant="primary" size="medium">
              <FaPhone />
              <a href={COMPANY_INFO.phoneLink} style={{ color: 'inherit' }}>
                {COMPANY_INFO.phoneDisplay}
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={t('Toggle menu')}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'mobile-menu-open' : ''}`}>
        <nav className="mobile-nav">
          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="mobile-nav-link"
              onClick={handleLinkClick}
            >
              {t(link.label)}
            </Link>
          ))}
          <div className="mobile-cta">
            <Button variant="primary" size="large">
              <FaPhone />
              <a href={COMPANY_INFO.phoneLink} style={{ color: 'inherit' }}>
                {COMPANY_INFO.phoneDisplay}
              </a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
