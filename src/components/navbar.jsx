
import { Link, NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg velora-navbar">
      <div className="container">

        {/* LOGO */}
        <Link to="/" className="navbar-brand velora-logo">
          <span className="logo-icon">V.</span>
          <div className="logo-text">
            <h2>VELORA</h2>
            <small>RESTAURANT & FINE DINING</small>
          </div>
        </Link>

        {/* MOBILE BUTTON */}
        <button
          className="navbar-toggler velora-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#veloraNavbar"
          aria-controls="veloraNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV LINKS */}
        <div className="collapse navbar-collapse" id="veloraNavbar">

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <NavLink to="/" className="nav-link">
                HOME
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                ABOUT
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/menu" className="nav-link">
                MENU
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/gallery" className="nav-link">
                GALLERY
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">
                CONTACT
              </NavLink>
            </li>

          </ul>

          {/* RESERVATION BUTTON */}
          <Link to="/contact" className="velora-nav-btn">
            RESERVE A TABLE <span>↗</span>
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
