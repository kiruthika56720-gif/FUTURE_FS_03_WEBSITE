import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

export function Contact() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="contact" className="section section--alt">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <MapPin size={14} aria-hidden="true" />
            <span>Visit or Reach Us</span>
          </span>
          <h2 className="section-title">Contact &amp; Location</h2>
          <p className="section-subtitle">
            Reach out to Rasi Hospital for doctor consultation timings, availability, or
            visit information on T.H. Road, Chennai.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__card">
            <h3 className="contact__hospital-name">{HOSPITAL_INFO.name}</h3>
            <p className="contact__category">{HOSPITAL_INFO.category}</p>

            <div className="contact__list">
              <div className="contact__item">
                <div className="contact__icon">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="contact__label">Address</p>
                  <p className="contact__value">{HOSPITAL_INFO.address}</p>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">
                  <Phone size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="contact__label">Phone</p>
                  <a href={`tel:${HOSPITAL_INFO.phone}`} className="contact__link">
                    {HOSPITAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="contact__label">Email</p>
                  <a href={`mailto:${HOSPITAL_INFO.email}`} className="contact__link">
                    {HOSPITAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">
                  <Clock size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="contact__label">Operating Availability</p>
                  <p className="contact__value">
                    Hospital Availability – {HOSPITAL_INFO.availability}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="map-placeholder" role="region" aria-label="Hospital Location Placeholder">
            <div className="map-placeholder__grid" aria-hidden="true" />
            <div className="map-placeholder__content">
              <div className="map-placeholder__pin">
                <MapPin size={28} aria-hidden="true" />
              </div>
              <h3 className="map-placeholder__title">T.H. Road, Chennai – 21</h3>
              <p className="map-placeholder__address">{HOSPITAL_INFO.address}</p>
              <span className="map-placeholder__badge">
                Exact Google Maps location pending verification
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
