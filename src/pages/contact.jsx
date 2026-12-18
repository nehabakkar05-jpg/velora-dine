
import React from "react";
import { Link } from "react-router-dom";
import "./contact.css";

function Contact() {
  return (
    <div className="velora-contact">

      {/* CONTACT HERO */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <span className="contact-subtitle">WE WOULD LOVE TO HEAR FROM YOU</span>
          <h1>Let's Connect</h1>
          <p>
            Every great dining experience begins with a conversation.
            Get in touch with us today.
          </p>
        </div>
      </section>

      {/* CONTACT INTRO */}
      <section className="contact-intro">
        <span className="contact-gold-label">GET IN TOUCH</span>
        <h2>We're Here For You</h2>
        <p>
          Whether you have a question, want to plan a special evening,
          or simply want to know more about VELORA, our team is always
          ready to assist you.
        </p>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="contact-main">
        <div className="contact-info">

          <span className="contact-gold-label">CONTACT DETAILS</span>
          <h2>Visit Our Restaurant</h2>
          <p className="contact-info-desc">
            Experience exceptional food, warm hospitality, and
            unforgettable moments at VELORA.
          </p>

          <div className="contact-detail">
            <div className="contact-icon">⌖</div>
            <div>
              <h4>Our Location</h4>
              <p>Karachi, Pakistan</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">☎</div>
            <div>
              <h4>Phone Number</h4>
              <p>+92 300 1234567</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">✉</div>
            <div>
              <h4>Email Address</h4>
              <p>hello@velora.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">◷</div>
            <div>
              <h4>Opening Hours</h4>
              <p>Monday – Sunday</p>
              <p>12:00 PM – 11:00 PM</p>
            </div>
          </div>

          <div className="contact-social">
            <h4>Follow Our Journey</h4>
            <div className="contact-social-links">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-box">
          <span className="contact-gold-label">SEND US A MESSAGE</span>
          <h2>Get In Touch</h2>
          <p>Have a question or reservation request? Write to us.</p>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for contacting VELORA!");
            e.target.reset();
          }}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label>Your Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>

              <div className="contact-field">
                <label>Your Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
            </div>

            <div className="contact-field">
              <label>Subject</label>
              <input type="text" placeholder="What is your message about?" required />
            </div>

            <div className="contact-field">
              <label>Your Message</label>
              <textarea rows="5" placeholder="Write your message here..." required></textarea>
            </div>

            <button type="submit" className="contact-submit">
              Send Message <span>→</span>
            </button>
          </form>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="contact-map-section">
        <div>
          <span className="contact-gold-label">COME AND VISIT</span>
          <h2>A Taste of Luxury<br />Awaits You</h2>
          <p>We look forward to welcoming you to VELORA.</p>
          <Link to="/menu" className="contact-menu-btn">
            Explore Our Menu →
          </Link>
        </div>

        <div className="contact-map">
          <iframe
            title="Karachi Location Map"
            src="https://maps.google.com/maps?q=Karachi%20Pakistan&t=&z=12&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

    </div>
  );
}

export default Contact;
