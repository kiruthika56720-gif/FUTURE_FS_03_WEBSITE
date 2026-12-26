import {
  Accessibility,
  Baby,
  Building2,
  CircleParking,
  CreditCard,
  DoorOpen,
  Smartphone,
  Stethoscope,
  Wallet,
} from 'lucide-react';
import { FACILITIES } from '../data/hospitalData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Facilities.css';

const FACILITY_ICONS = {
  parking: CircleParking,
  accessibility: Accessibility,
  door: DoorOpen,
  stethoscope: Stethoscope,
  baby: Baby,
  creditCard: CreditCard,
  wallet: Wallet,
  smartphone: Smartphone,
};

export function Facilities() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="facilities" className="section section--alt">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Building2 size={14} aria-hidden="true" />
            <span>Accessibility &amp; Convenience</span>
          </span>
          <h2 className="section-title">Patient Facilities</h2>
          <p className="section-subtitle">
            Designed to provide convenient access, dedicated consultation spaces, and
            flexible payment options for patients and visiting families.
          </p>
        </div>

        <div className="facilities-grid">
          {FACILITIES.map((facility) => {
            const IconComponent = FACILITY_ICONS[facility.icon] || Building2;
            return (
              <div key={facility.id} className="facility-card">
                <div className="facility-card__icon">
                  <IconComponent size={22} aria-hidden="true" />
                </div>
                <div className="facility-card__content">
                  <span className="facility-card__category">{facility.category}</span>
                  <h3 className="facility-card__title">{facility.title}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
