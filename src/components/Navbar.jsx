import { useEffect, useState } from 'react';
import { CalendarCheck, Clock, Menu, Phone, X } from 'lucide-react';
import { HOSPITAL_INFO, NAV_LINKS } from '../data/hospitalData';
import { HospitalLogo } from './HospitalLogo';
import './Navbar.css';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <div className="top-bar">
        <div className="container top-bar__inner">
          <div className="top-bar__item">
            <span className="status-dot" aria-hidden="true" />
            <Clock size={14} aria-hidden="true" />
            <span>Hospital Availability – {HOSPITAL_INFO.availability}</span>
          </div>
          <div className="top-bar__right">
            <span className="top-bar__address">{HOSPITAL_INFO.shortAddress}</span>
            <a
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="top-bar__phone"
              aria-label={`Call Rasi Hospital at ${HOSPITAL_INFO.phoneDisplay}`}
            >
              <Phone size={14} aria-hidden="true" />
              <span>{HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <nav className="navbar" aria-label="Primary Navigation">
        <div className="container navbar__inner">
          <HospitalLogo />

          <ul className="navbar__links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="navbar__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <a href="#appointment" className="btn btn--primary btn--sm">
              <CalendarCheck size={16} aria-hidden="true" />
              <span>Request Appointment</span>
            </a>

            <button
              type="button"
              className="navbar__toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="container mobile-menu__inner">
          <ul className="mobile-menu__links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-menu__link"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu__footer">
            <a
              href="#appointment"
              className="btn btn--primary mobile-menu__cta"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={handleNavClick}
            >
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Request Appointment</span>
            </a>
            <a
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="btn btn--outline mobile-menu__cta"
              tabIndex={mobileOpen ? 0 : -1}
            >
              <Phone size={18} aria-hidden="true" />
              <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
