import { HeartHandshake, MapPin } from 'lucide-react';
import aboutHospitalImg from '../assets/about-hospital.jpg';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

export function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        className={`container about__grid reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="about__media">
          <div className="about__image-wrapper">
            <img
              src={aboutHospitalImg}
              alt="Welcoming entrance lounge and consultation corridor at Rasi Hospital"
              className="about__image"
            />
          </div>
          <div className="about__caption-card">
            <MapPin size={18} className="about__caption-icon" aria-hidden="true" />
            <div>
              <p className="about__caption-title">Serving Chennai – 21</p>
              <p className="about__caption-text">
                Located on T.H. Road for convenient community access
              </p>
            </div>
          </div>
        </div>

        <div className="about__content">
          <span className="section-eyebrow">
            <HeartHandshake size={14} aria-hidden="true" />
            <span>Patient-Centred Care</span>
          </span>
          <h2 className="section-title">About Rasi Hospital</h2>

          <div className="about__paragraphs">
            <p>
              Rasi Hospital is a healthcare facility located on T.H. Road, Chennai, Tamil
              Nadu, dedicated to providing accessible medical consultation and healthcare
              services to the local community.
            </p>
            <p>
              With a focus on patient care and medical consultation, Rasi Hospital
              provides access to general medical and child healthcare consultations through
              qualified medical practitioners.
            </p>
            <p>
              The hospital aims to support patients with their healthcare needs by
              offering medical guidance, professional consultations and attention to
              individual patient requirements.
            </p>
            <p>
              With its commitment to accessible healthcare, Rasi Hospital strives to
              provide a welcoming environment where patients and families can seek medical
              assistance and professional healthcare advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
