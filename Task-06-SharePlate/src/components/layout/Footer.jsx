import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__title">SharePlate — Food Donation &amp; Redistribution Platform</p>
          <p className="site-footer__note">
            Auspify Technologies UI/UX Development Internship · Task 6
          </p>
        </div>

        <p className="site-footer__disclaimer">
          Client-side interactive prototype using illustrative sample records persisted in browser
          localStorage.
        </p>
      </div>
    </footer>
  );
}
