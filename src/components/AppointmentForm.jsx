import { useState } from 'react';
import { CalendarCheck, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { CONSULTATION_TYPES, DOCTOR_OPTIONS, HOSPITAL_INFO } from '../data/hospitalData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './AppointmentForm.css';

const TODAY_ISO = new Date().toISOString().split('T')[0];

const INITIAL_FORM = {
  fullName: '',
  contactNumber: '',
  age: '',
  consultationType: CONSULTATION_TYPES[0],
  preferredDoctor: DOCTOR_OPTIONS[0],
  preferredDate: '',
  preferredTime: '',
  reason: '',
};

export function AppointmentForm({ selectedDoctor, selectedType }) {
  const [ref, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState(() => ({
    ...INITIAL_FORM,
    preferredDoctor: selectedDoctor || INITIAL_FORM.preferredDoctor,
    consultationType: selectedType || INITIAL_FORM.consultationType,
  }));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter the patient’s full name.';
    }
    const digits = formData.contactNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.contactNumber = 'Please enter a valid 10-digit contact number.';
    }
    const ageNum = Number(formData.age);
    if (!formData.age || Number.isNaN(ageNum) || ageNum < 0 || ageNum > 120) {
      nextErrors.age = 'Please enter a valid age.';
    }
    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred appointment date.';
    }
    if (!formData.preferredTime.trim()) {
      nextErrors.preferredTime = 'Please indicate a preferred consultation time.';
    }
    if (!formData.reason.trim()) {
      nextErrors.reason = 'Please briefly describe the reason for consultation.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="appointment" className="section">
      <div
        ref={ref}
        className={`container appointment__grid reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="appointment__info">
          <span className="section-eyebrow">
            <CalendarCheck size={14} aria-hidden="true" />
            <span>Consultation Request</span>
          </span>
          <h2 className="section-title">Request an Appointment</h2>
          <p className="section-subtitle">
            Submit your preferred consultation details below. Our hospital team reviews
            requests and coordinates with you directly regarding doctor availability.
          </p>

          <div className="appointment__notices">
            <div className="appointment__notice-card">
              <Info size={20} className="appointment__notice-icon" aria-hidden="true" />
              <div>
                <h3 className="appointment__notice-title">
                  Appointment Request Interface
                </h3>
                <p className="appointment__notice-text">
                  This form is an appointment request interface, not an automated online
                  booking system. An appointment is not confirmed until hospital staff
                  verify doctor availability and timing with you.
                </p>
              </div>
            </div>

            <div className="appointment__notice-card appointment__notice-card--privacy">
              <ShieldAlert
                size={20}
                className="appointment__notice-icon"
                aria-hidden="true"
              />
              <div>
                <h3 className="appointment__notice-title">Patient Privacy</h3>
                <p className="appointment__notice-text">
                  No personal or medical information is transmitted to external servers in
                  this frontend preview. For immediate assistance, please call{' '}
                  <a href={`tel:${HOSPITAL_INFO.phone}`} className="appointment__phone-link">
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="appointment__card">
          {submitted ? (
            <div className="appointment__success" role="status" aria-live="polite">
              <div className="appointment__success-icon">
                <CheckCircle2 size={36} aria-hidden="true" />
              </div>
              <h3 className="appointment__success-title">Appointment Request Received</h3>
              <p className="appointment__success-message">
                Thank you for your appointment request. Hospital staff can contact you to
                confirm doctor availability and consultation timing.
              </p>

              <div className="appointment__summary">
                <div>
                  <span>Patient</span>
                  <strong>{formData.fullName}</strong>
                </div>
                <div>
                  <span>Consultation Type</span>
                  <strong>{formData.consultationType}</strong>
                </div>
                <div>
                  <span>Preferred Doctor</span>
                  <strong>{formData.preferredDoctor}</strong>
                </div>
                <div>
                  <span>Preferred Date &amp; Time</span>
                  <strong>
                    {formData.preferredDate} · {formData.preferredTime}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                className="btn btn--outline"
                onClick={handleReset}
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form className="appointment-form" onSubmit={handleSubmit} noValidate>
              <div className="appointment-form__row">
                <div className="form-field">
                  <label htmlFor="fullName" className="form-label">
                    Full Name <span className="form-required">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                    placeholder="Enter patient's full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <span className="form-error">{errors.fullName}</span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contactNumber" className="form-label">
                    Contact Number <span className="form-required">*</span>
                  </label>
                  <input
                    id="contactNumber"
                    name="contactNumber"
                    type="tel"
                    className={`form-input ${errors.contactNumber ? 'form-input--error' : ''}`}
                    placeholder="e.g. 98765 43210"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.contactNumber)}
                  />
                  {errors.contactNumber && (
                    <span className="form-error">{errors.contactNumber}</span>
                  )}
                </div>
              </div>

              <div className="appointment-form__row appointment-form__row--three">
                <div className="form-field">
                  <label htmlFor="age" className="form-label">
                    Age <span className="form-required">*</span>
                  </label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="0"
                    max="120"
                    className={`form-input ${errors.age ? 'form-input--error' : ''}`}
                    placeholder="Years"
                    value={formData.age}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.age)}
                  />
                  {errors.age && <span className="form-error">{errors.age}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="consultationType" className="form-label">
                    Consultation Type
                  </label>
                  <select
                    id="consultationType"
                    name="consultationType"
                    className="form-input"
                    value={formData.consultationType}
                    onChange={handleChange}
                  >
                    {CONSULTATION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="preferredDoctor" className="form-label">
                    Preferred Doctor
                  </label>
                  <select
                    id="preferredDoctor"
                    name="preferredDoctor"
                    className="form-input"
                    value={formData.preferredDoctor}
                    onChange={handleChange}
                  >
                    {DOCTOR_OPTIONS.map((doc) => (
                      <option key={doc} value={doc}>
                        {doc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="appointment-form__row">
                <div className="form-field">
                  <label htmlFor="preferredDate" className="form-label">
                    Preferred Appointment Date <span className="form-required">*</span>
                  </label>
                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    min={TODAY_ISO}
                    className={`form-input ${errors.preferredDate ? 'form-input--error' : ''}`}
                    value={formData.preferredDate}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.preferredDate)}
                  />
                  {errors.preferredDate && (
                    <span className="form-error">{errors.preferredDate}</span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="preferredTime" className="form-label">
                    Preferred Consultation Time <span className="form-required">*</span>
                  </label>
                  <input
                    id="preferredTime"
                    name="preferredTime"
                    type="text"
                    className={`form-input ${errors.preferredTime ? 'form-input--error' : ''}`}
                    placeholder="e.g. 11:30 AM or 7:30 PM"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.preferredTime)}
                  />
                  {errors.preferredTime && (
                    <span className="form-error">{errors.preferredTime}</span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="reason" className="form-label">
                  Reason for Consultation <span className="form-required">*</span>
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  rows="3"
                  className={`form-input form-textarea ${errors.reason ? 'form-input--error' : ''}`}
                  placeholder="Briefly describe your symptoms or consultation needs"
                  value={formData.reason}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.reason)}
                />
                {errors.reason && <span className="form-error">{errors.reason}</span>}
              </div>

              <button type="submit" className="btn btn--primary appointment-form__submit">
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Submit Appointment Request</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
