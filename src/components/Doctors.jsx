import { CalendarCheck, Clock, GraduationCap, Info, Stethoscope } from 'lucide-react';
import { DOCTORS } from '../data/hospitalData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Doctors.css';

function DoctorPlaceholderIllustration({ accent }) {
  const accentColors = {
    primary: { bg: '#EBF2FA', coat: '#12345A', badge: '#2678B8' },
    teal: { bg: '#E6F8F5', coat: '#145369', badge: '#25B6A4' },
    secondary: { bg: '#EEF4FA', coat: '#335982', badge: '#6B8199' },
  };
  const palette = accentColors[accent] || accentColors.primary;

  return (
    <div
      className="doctor-card__illustration"
      style={{ backgroundColor: palette.bg }}
      aria-hidden="true"
    >
      <svg
        width="108"
        height="108"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="60" cy="60" r="54" fill="#FFFFFF" fillOpacity="0.85" />
        {/* Stylized shoulders / medical coat silhouette */}
        <path
          d="M28 102C28 84.3269 42.3269 70 60 70C77.6731 70 92 84.3269 92 102"
          fill={palette.coat}
          fillOpacity="0.14"
        />
        <path
          d="M34 102C34 87.6406 45.6406 76 60 76C74.3594 76 86 87.6406 86 102"
          stroke={palette.coat}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Stylized head silhouette */}
        <circle
          cx="60"
          cy="48"
          r="17"
          fill={palette.coat}
          fillOpacity="0.16"
          stroke={palette.coat}
          strokeWidth="3"
        />
        {/* Subtle stethoscope collar arc */}
        <path
          d="M46 79C46 89 52 94 60 94C68 94 74 89 74 79"
          stroke={palette.badge}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="60" cy="96" r="4" fill={palette.badge} />
      </svg>
    </div>
  );
}

export function Doctors({ onSelectDoctor }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="doctors" className="section section--alt">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Stethoscope size={14} aria-hidden="true" />
            <span>Medical Practitioners</span>
          </span>
          <h2 className="section-title">Our Doctors</h2>
          <p className="section-subtitle">
            Consult with qualified medical practitioners dedicated to attentive patient
            care and clear medical guidance.
          </p>
        </div>

        <div className="doctors-grid">
          {DOCTORS.map((doctor) => (
            <article key={doctor.id} className="doctor-card">
              <DoctorPlaceholderIllustration accent={doctor.accent} />

              <div className="doctor-card__body">
                {doctor.speciality ? (
                  <span className="doctor-card__speciality">{doctor.speciality}</span>
                ) : (
                  <span className="doctor-card__speciality doctor-card__speciality--pending">
                    Consultation Details Pending
                  </span>
                )}

                <h3 className="doctor-card__name">{doctor.name}</h3>

                {doctor.qualification && (
                  <p className="doctor-card__qualification">
                    <GraduationCap size={16} aria-hidden="true" />
                    <span>{doctor.qualification}</span>
                  </p>
                )}

                <div className="doctor-card__schedule">
                  {doctor.timing ? (
                    <div className="doctor-card__timing">
                      <Clock size={16} className="doctor-card__timing-icon" aria-hidden="true" />
                      <div>
                        <p className="doctor-card__timing-label">Consultation Timing</p>
                        <p className="doctor-card__timing-value">{doctor.timing}</p>
                        {doctor.timingNote && (
                          <p className="doctor-card__timing-note">{doctor.timingNote}</p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="doctor-card__timing">
                      <Info size={16} className="doctor-card__timing-icon" aria-hidden="true" />
                      <div>
                        <p className="doctor-card__timing-label">Schedule &amp; Profile</p>
                        <p className="doctor-card__timing-note">{doctor.timingNote}</p>
                      </div>
                    </div>
                  )}
                </div>

                <a
                  href="#appointment"
                  className="btn btn--outline btn--sm doctor-card__cta"
                  onClick={() =>
                    onSelectDoctor?.(
                      doctor.optionLabel || 'Other Doctor – Subject to Availability',
                      doctor.consultationType
                    )
                  }
                >
                  <CalendarCheck size={15} aria-hidden="true" />
                  <span>Request Consultation</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
