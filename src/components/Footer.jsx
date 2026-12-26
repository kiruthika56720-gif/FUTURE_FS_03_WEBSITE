import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { HOSPITAL_INFO, NAV_LINKS, SERVICES } from '../data/hospitalData';
import { HospitalLogo } from './HospitalLogo';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <HospitalLogo variant="light" />
          <p className="site-footer__tagline">
            Providing accessible medical consultation and healthcare services for
            individuals and families on T.H. Road, Chennai.
          </p>
          <div className="site-footer__availability">
            <Clock size={16} aria-hidden="true" />
            <span>Hospital Availability – {HOSPITAL_INFO.availability}</span>
          </div>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Quick Navigation</h3>
          <ul className="site-footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="site-footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Available Services</h3>
          <ul className="site-footer__links">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href="#services" className="site-footer__link">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Hospital Address</h3>
          <ul className="site-footer__contact">
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>{HOSPITAL_INFO.address}</span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${HOSPITAL_INFO.phone}`}>{HOSPITAL_INFO.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${HOSPITAL_INFO.email}`}>{HOSPITAL_INFO.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>
            &copy; {CURRENT_YEAR} {HOSPITAL_INFO.name}, Chennai. All rights reserved.
          </p>
          <p className="site-footer__note">
            Individual doctor consultation timings may differ. Contact the hospital to
            confirm availability.
          </p>
        </div>
      </div>
    </footer>
  );
}
