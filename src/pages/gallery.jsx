
import React from "react";
import { Link } from "react-router-dom";
import "./gallery.css";

function Gallery() {
  const galleryItems = [
    {
      image: "photo-1473093295043-cdd812d0e601",
      title: "Signature Pasta",
      category: "CULINARY ART",
      size: "gallery-large",
    },
    {
      image: "photo-1414235077428-338989a2e8c0",
      title: "Fine Dining",
      category: "OUR EXPERIENCE",
      size: "",
    },
    {
      image: "photo-1547592180-85f173990554",
      title: "Fresh & Flavorful",
      category: "FRESH INGREDIENTS",
      size: "",
    },
    {
      image: "photo-1517248135467-4c7edcad34c4",
      title: "Elegant Interiors",
      category: "OUR RESTAURANT",
      size: "gallery-tall",
    },
    {
      image: "photo-1546549032-9571cd6b27df",
      title: "Art on Every Plate",
      category: "SIGNATURE DISHES",
      size: "",
    },
    {
      image: "photo-1559339352-11d035aa65de",
      title: "Warm Ambience",
      category: "THE VELORA MOMENT",
      size: "",
    },
    {
      image: "photo-1555396273-367ea4eb4db5",
      title: "Beautiful Gatherings",
      category: "MEMORABLE MOMENTS",
      size: "",
    },
    {
      image: "photo-1551218808-94e220e084d2",
      title: "The Art of Dining",
      category: "FOOD & PASSION",
      size: "",
    },
  ];

  return (
    <div className="velora-gallery">

      {/* GALLERY HERO */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <span className="gallery-gold-label">A FEAST FOR THE EYES</span>
          <h1>Our Gallery</h1>
          <div className="gallery-divider"></div>
          <p>
            Discover the beauty of fine dining, exquisite flavors,
            and unforgettable moments at VELORA.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="gallery-intro">
        <span className="gallery-gold-label">THE VELORA EXPERIENCE</span>
        <h2>More Than a Meal.<br />It's a Beautiful Memory.</h2>
        <p>
          From thoughtfully crafted dishes to our elegant atmosphere,
          every detail is designed to make your dining experience special.
        </p>
      </section>

      {/* GALLERY GRID */}
      <section className="gallery-grid-section">
        <div className="gallery-section-heading">
          <div>
            <span className="gallery-gold-label">EXPLORE OUR WORLD</span>
            <h2>Moments at VELORA</h2>
          </div>
          <p>
            Taste the passion.<br />
            See the artistry.
          </p>
        </div>

        <div className="velora-gallery-grid">
          {galleryItems.map((item, index) => (
            <div className={`gallery-card ${item.size}`} key={index}>
              <img
                src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1000&q=85`}
                alt={item.title}
                loading="lazy"
              />

              <div className="gallery-card-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <div className="gallery-card-line"></div>
              </div>

              <div className="gallery-card-number">
                {String(index + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY QUOTE */}
      <section className="gallery-quote">
        <span className="gallery-gold-label">OUR PHILOSOPHY</span>
        <h2>
          “We don't just serve food.<br />
          We create moments worth remembering.”
        </h2>
        <div className="gallery-divider"></div>
        <p>VELORA — WHERE EVERY BITE BECOMES AN EXPERIENCE</p>
      </section>

      {/* CTA */}
      <section className="gallery-cta">
        <div>
          <span className="gallery-gold-label">YOUR TABLE IS WAITING</span>
          <h2>Make Your Own<br />VELORA Memories</h2>
          <p>
            Come experience our flavors, hospitality, and beautiful atmosphere.
          </p>
        </div>

        <div className="gallery-cta-buttons">
          <Link to="/menu" className="gallery-btn-gold">
            Explore Our Menu →
          </Link>
          <Link to="/contact" className="gallery-btn-outline">
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Gallery;
