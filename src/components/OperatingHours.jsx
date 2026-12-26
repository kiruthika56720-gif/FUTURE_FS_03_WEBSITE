import { Clock, Phone } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import './OperatingHours.css';

export function OperatingHours() {
  return (
    <section className="operating-hours" aria-label="Hospital Operating Hours">
      <div className="container">
        <div className="operating-hours__banner">
          <div className="operating-hours__content">
            <div className="operating-hours__badge">
              <Clock size={18} aria-hidden="true" />
              <span>24-Hour Hospital Availability</span>
            </div>
            <h2 className="operating-hours__title">
              Hospital Availability – Open 24 Hours
            </h2>
            <p className="operating-hours__note">
              Individual doctor consultation timings may differ. Please contact the
              hospital to confirm availability.
            </p>
          </div>

          <div className="operating-hours__actions">
            <a href={`tel:${HOSPITAL_INFO.phone}`} className="btn btn--accent">
              <Phone size={18} aria-hidden="true" />
              <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
