import {
  Accessibility,
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
} from 'lucide-react';
import heroHospitalImg from '../assets/hero-hospital.jpg';
import { HOSPITAL_INFO } from '../data/hospitalData';
import './Hero.css';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__badges">
            <span className="hero-pill hero-pill--live">
              <span className="hero-pill__pulse" aria-hidden="true" />
              <Clock size={15} aria-hidden="true" />
              <span>Open 24 Hours</span>
            </span>
            <span className="hero-pill hero-pill--rating">
              <Star size={14} fill="#F59E0B" color="#F59E0B" aria-hidden="true" />
              <span>
                {HOSPITAL_INFO.rating.score} ({HOSPITAL_INFO.rating.reviews} reviews)
              </span>
            </span>
          </div>

          <h1 className="hero__title">Your Health Deserves Professional Care</h1>

          <p className="hero__subtitle">
            Providing accessible medical consultation and healthcare services for
            individuals and families at Rasi Hospital, Chennai.
          </p>

          <div className="hero__actions">
            <a href="#appointment" className="btn btn--primary">
              <CalendarCheck size={18} aria-hidden="true" />
              <span>Request an Appointment</span>
            </a>
            <a href="#services" className="btn btn--outline">
              <span>Explore Our Services</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <MapPin size={17} className="hero__meta-icon" aria-hidden="true" />
              <span>{HOSPITAL_INFO.address}</span>
            </div>
            <div className="hero__meta-item">
              <Accessibility size={17} className="hero__meta-icon" aria-hidden="true" />
              <span>Wheelchair-accessible entrance &amp; car parking</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-frame">
            <img
              src={heroHospitalImg}
              alt="Modern sunlit reception and consultation atrium at Rasi Hospital"
              className="hero__image"
            />
          </div>

          <div className="hero__float-card hero__float-card--top">
            <div className="hero__float-icon hero__float-icon--teal">
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="hero__float-label">Multi-speciality Care</p>
              <p className="hero__float-value">General &amp; Paediatric Consultations</p>
            </div>
          </div>

          <div className="hero__float-card hero__float-card--bottom">
            <div className="hero__float-icon hero__float-icon--navy">
              <Clock size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="hero__float-label">Hospital Availability</p>
              <p className="hero__float-value">Open 24 Hours · Chennai – 21</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
