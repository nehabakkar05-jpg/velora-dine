
import { Link } from "react-router-dom";
import "./about.css";

function About() {
  return (
    <div className="velora-about">

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="container text-center">
          <span className="about-eyebrow">THE STORY BEHIND VELORA</span>
          <h1>More Than Dining,<br /><span>A Beautiful Experience</span></h1>
          <p>Where passion for food meets the art of hospitality.</p>
          <div className="about-hero-divider">✦</div>
          <span className="about-breadcrumb">HOME / ABOUT US</span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="container">
          <div className="row align-items-center gy-5">

            <div className="col-lg-6">
              <div className="about-story-image">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85"
                  alt="VELORA restaurant dining atmosphere"
                />
                <div className="about-image-label">
                  <span>EST.</span>
                  <h3>Made With Passion</h3>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about-story-content">
                <span className="about-section-label">OUR STORY</span>

                <h2>
                  The Beginning of
                  <span> Something Extraordinary</span>
                </h2>

                <div className="about-gold-line">✦</div>

                <p>
                  VELORA was created from a simple yet beautiful idea:
                  great food should bring people together and turn
                  ordinary moments into unforgettable memories.
                </p>

                <p>
                  Inspired by timeless elegance and the richness of
                  global flavors, we bring creativity, quality and
                  heartfelt hospitality to every dining experience.
                </p>

                <p>
                  Every detail matters to us, from the ingredients
                  we choose to the atmosphere we create for our guests.
                </p>

                <Link to="/menu" className="about-story-btn">
                  EXPLORE OUR MENU ↗
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy">
        <div className="container">

          <div className="about-heading text-center">
            <span className="about-section-label">WHAT WE BELIEVE</span>
            <h2>Our Dining Philosophy</h2>
            <p>Three simple principles that define everything we do.</p>
          </div>

          <div className="row g-4 mt-4">

            <div className="col-lg-4 col-md-6">
              <div className="philosophy-card">
                <span className="philosophy-number">01</span>
                <div className="philosophy-icon">✦</div>
                <h3>Exceptional Quality</h3>
                <p>
                  We carefully select our ingredients and focus
                  on quality, freshness and beautiful flavors.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="philosophy-card">
                <span className="philosophy-number">02</span>
                <div className="philosophy-icon">♨</div>
                <h3>Passion in Every Dish</h3>
                <p>
                  Every recipe is thoughtfully prepared with
                  creativity, dedication and attention to detail.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="philosophy-card">
                <span className="philosophy-number">03</span>
                <div className="philosophy-icon">◇</div>
                <h3>Warm Hospitality</h3>
                <p>
                  We believe every guest deserves a welcoming
                  atmosphere and a memorable dining experience.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CHEF SECTION */}
      <section className="about-chef">
        <div className="container">
          <div className="row align-items-center gy-5">

            <div className="col-lg-6">
              <div className="about-chef-image">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=85"
                  alt="Professional chef preparing a gourmet dish"
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about-chef-content">
                <span className="about-section-label">THE ART OF COOKING</span>

                <h2>
                  Crafted by Passion,
                  <span> Inspired by Flavor</span>
                </h2>

                <div className="about-gold-line">✦</div>

                <p>
                  Behind every unforgettable dish is a passion
                  for creativity, flavor and the art of cooking.
                  At VELORA, our culinary philosophy celebrates
                  fresh ingredients and thoughtful presentation.
                </p>

                <p>
                  We bring together inspiration from different
                  cuisines to create dishes that delight the senses
                  and make every visit special.
                </p>

                <div className="chef-signature">
                  <span>VELORA</span>
                  <small>OUR CULINARY TEAM</small>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="container">

          <div className="about-heading text-center">
            <span className="about-section-label">THE VELORA PROMISE</span>
            <h2>What Makes Us Special</h2>
          </div>

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <div className="about-value-box">
                <span>01</span>
                <h3>Fresh Ingredients</h3>
                <p>Quality ingredients are at the heart of every creation.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-value-box">
                <span>02</span>
                <h3>Elegant Atmosphere</h3>
                <p>A beautiful setting designed for meaningful moments.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-value-box">
                <span>03</span>
                <h3>Memorable Service</h3>
                <p>Thoughtful hospitality that makes every guest feel welcome.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT QUOTE */}
      <section className="about-quote">
        <div className="container text-center">
          <span className="quote-symbol">“</span>
          <h2>Good Food. Beautiful Moments.<br /><span>Memories That Last.</span></h2>
          <p>Every visit to VELORA is a celebration of flavor and elegance.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container text-center">
          <span className="about-section-label">YOUR EXPERIENCE AWAITS</span>
          <h2>Come and Experience VELORA</h2>
          <p>Discover our signature flavors and make your next meal unforgettable.</p>

          <div className="about-cta-buttons">
            <Link to="/menu" className="about-cta-btn">
              EXPLORE MENU ↗
            </Link>

            <Link to="/contact" className="about-cta-outline">
              CONTACT US
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
