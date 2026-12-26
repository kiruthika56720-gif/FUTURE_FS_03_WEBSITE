export function HospitalLogo({ variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <a href="#home" className="hospital-logo" aria-label="Rasi Hospital Home">
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="44"
          height="44"
          rx="12"
          fill={isLight ? 'rgba(255, 255, 255, 0.14)' : '#12345A'}
        />
        <rect x="18.5" y="10" width="7" height="24" rx="2.5" fill="#FFFFFF" />
        <rect x="10" y="18.5" width="24" height="7" rx="2.5" fill="#25B6A4" />
      </svg>
      <span className="hospital-logo__text">
        <span
          className="hospital-logo__name"
          style={{ color: isLight ? '#FFFFFF' : '#12345A' }}
        >
          Rasi Hospital
        </span>
        <span
          className="hospital-logo__sub"
          style={{
            color: isLight ? 'rgba(255, 255, 255, 0.78)' : '#4B627B',
          }}
        >
          Multi-speciality Hospital
        </span>
      </span>
    </a>
  );
}
