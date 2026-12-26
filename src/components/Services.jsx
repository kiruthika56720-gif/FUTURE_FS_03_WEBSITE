import { Baby, CalendarClock, CheckCircle2, HeartPulse, Stethoscope } from 'lucide-react';
import { SERVICES } from '../data/hospitalData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

const SERVICE_ICONS = {
  stethoscope: Stethoscope,
  baby: Baby,
  calendar: CalendarClock,
};

export function Services() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="services" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <HeartPulse size={14} aria-hidden="true" />
            <span>Medical Consultations</span>
          </span>
          <h2 className="section-title">Medical Services</h2>
          <p className="section-subtitle">
            Accessible consultation services focused on general health, child healthcare,
            and attentive medical guidance for individuals and families.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const IconComponent = SERVICE_ICONS[service.icon] || Stethoscope;

            return (
              <article key={service.id} className="service-card">
                <div className="service-card__icon">
                  <IconComponent size={26} aria-hidden="true" />
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>

                <ul className="service-card__list">
                  {service.points.map((point) => (
                    <li key={point} className="service-card__item">
                      <CheckCircle2
                        size={17}
                        className="service-card__check"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
