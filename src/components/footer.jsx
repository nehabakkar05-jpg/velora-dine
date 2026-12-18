
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="velora-footer">

      {/* MAIN FOOTER */}
      <div className="container">
        <div className="row gy-5">

          {/* BRAND */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="footer-brand">
              <span className="footer-logo-icon">V.</span>
              <h2>VELORA</h2>
            </Link>

            <p className="footer-description">
              Where every bite becomes an experience.
              Discover the perfect blend of exquisite flavors,
              elegant dining and unforgettable moments.
            </p>

            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">FB</a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer">PI</a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">EXPLORE</h5>

            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/menu">Our Menu</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* OPENING HOURS */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">OPENING HOURS</h5>

            <div className="footer-hours">
              <p><span>Monday - Friday</span><span>12 PM - 11 PM</span></p>
              <p><span>Saturday</span><span>1 PM - 12 AM</span></p>
              <p><span>Sunday</span><span>1 PM - 10 PM</span></p>
            </div>
          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">GET IN TOUCH</h5>

            <div className="footer-contact">
              <p>
                <span className="footer-contact-icon">⌖</span>
                Karachi, Pakistan
              </p>

              <p>
                <span className="footer-contact-icon">✉</span>
                hello@velora.com
              </p>

              <p>
                <span className="footer-contact-icon">☎</span>
                +92 300 1234567
              </p>
            </div>

            <Link to="/contact" className="footer-reserve-btn">
              RESERVE YOUR TABLE ↗
            </Link>
          </div>

        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">

            <p>
              © {new Date().getFullYear()} VELORA Restaurant.
              All Rights Reserved.
            </p>

            <p className="footer-bottom-tagline">
              Crafted with Elegance <span>✦</span>
            </p>

          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
