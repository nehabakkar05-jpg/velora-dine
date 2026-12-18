
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="velora-home">

      {/* HERO SECTION */}
      <section className="velora-hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 hero-content">
              <span className="hero-eyebrow">WELCOME TO</span>

              <h1>
                VELORA
                <span>Restaurant & Fine Dining</span>
              </h1>

              <h3>Where Every Bite Becomes an Experience</h3>

              <div className="hero-divider">
                <span>✦</span>
              </div>

              <p>
                Indulge in a culinary journey of exquisite flavors,
                elegant ambience and unforgettable moments.
                Experience dining like never before.
              </p>

              <div className="hero-buttons">
                <Link to="/menu" className="hero-btn primary-btn">
                  EXPLORE MENU <span>↗</span>
                </Link>

                <Link to="/contact" className="hero-btn outline-btn">
                  RESERVE A TABLE
                </Link>
              </div>

              <div className="hero-pagination">
                <span className="active">01</span>
                <span>02</span>
                <span>03</span>
                <div className="pagination-line"></div>
              </div>
            </div>

            <div className="col-lg-6 hero-image-col">
              <div className="hero-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85"
                  alt="Luxury gourmet restaurant dish"
                  className="hero-food-image"
                />
                <div className="hero-image-label">
                  <span>THE ART OF FINE DINING</span>
                  <h4>Made With Passion</h4>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="velora-welcome">
        <div className="container">
          <div className="row align-items-center gy-5">

            <div className="col-lg-6">
              <div className="welcome-image-box">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85"
                  alt="Elegant restaurant dining experience"
                />
                <div className="welcome-image-tag">
                  <span>✦</span>
                  A MOMENT TO REMEMBER
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="welcome-content">
                <span className="section-eyebrow">OUR PHILOSOPHY</span>

                <h2>
                  A Taste of Luxury,
                  <span> A World of Flavors</span>
                </h2>

                <div className="welcome-divider">✦</div>

                <p>
                  At VELORA, every dish tells a story. We believe
                  exceptional food, warm hospitality and a beautiful
                  atmosphere create moments worth celebrating.
                </p>

                <p>
                  From carefully selected ingredients to the finest
                  details on your plate, our passion is to make every
                  visit truly unforgettable.
                </p>

                <Link to="/about" className="welcome-link">
                  DISCOVER OUR STORY <span>↗</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED MENU */}
      <section className="velora-featured">
        <div className="container">

          <div className="featured-heading text-center">
            <span className="section-eyebrow">A TASTE OF PERFECTION</span>
            <h2>Our Signature Dishes</h2>
            <p>Crafted with passion. Served with elegance.</p>
          </div>

          <div className="row g-4 mt-4">

            <div className="col-lg-3 col-md-6">
              <div className="dish-card">
                <div className="dish-image">
                  <img
                    src="https://images.unsplash.com/photo- pasta?auto=format&fit=crop&w=800&q=85"
                    alt="Signature pasta"
                  />
                  <span className="dish-number">01</span>
                </div>
                <div className="dish-info">
                  <span>CHEF'S SPECIAL</span>
                  <h3>Truffle Pasta</h3>
                  <p>Rich, creamy and beautifully prepared.</p>
                  <div className="dish-bottom">
                    <strong>Rs. 2,450</strong>
                    <Link to="/menu">VIEW MENU ↗</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="dish-card">
                <div className="dish-image">
                  <img
                    src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=85"
                    alt="Grilled salmon"
                  />
                  <span className="dish-number">02</span>
                </div>
                <div className="dish-info">
                  <span>FRESH & FLAVORFUL</span>
                  <h3>Grilled Salmon</h3>
                  <p>Fresh herbs and a delicate signature sauce.</p>
                  <div className="dish-bottom">
                    <strong>Rs. 3,200</strong>
                    <Link to="/menu">VIEW MENU ↗</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="dish-card">
                <div className="dish-image">
                  <img
                    src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85"
                    alt="Premium steak"
                  />
                  <span className="dish-number">03</span>
                </div>
                <div className="dish-info">
                  <span>PREMIUM SELECTION</span>
                  <h3>Grilled Steak</h3>
                  <p>Perfectly grilled with seasonal sides.</p>
                  <div className="dish-bottom">
                    <strong>Rs. 4,500</strong>
                    <Link to="/menu">VIEW MENU ↗</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="dish-card">
                <div className="dish-image">
                  <img
                    src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=85"
                    alt="Chocolate dessert"
                  />
                  <span className="dish-number">04</span>
                </div>
                <div className="dish-info">
                  <span>SWEET INDULGENCE</span>
                  <h3>Velora Dessert</h3>
                  <p>A delicious finale to your dining experience.</p>
                  <div className="dish-bottom">
                    <strong>Rs. 1,450</strong>
                    <Link to="/menu">VIEW MENU ↗</Link>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="featured-btn-wrap">
            <Link to="/menu" className="featured-menu-btn">
              EXPLORE FULL MENU <span>↗</span>
            </Link>
          </div>

        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="velora-experience">
        <div className="container">
          <div className="experience-box">

            <div className="row align-items-center gy-4">

              <div className="col-lg-5">
                <div className="experience-image">
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85"
                    alt="VELORA elegant restaurant interior"
                  />
                </div>
              </div>

              <div className="col-lg-4">
                <div className="experience-content">
                  <span className="section-eyebrow">OUR RESTAURANT</span>

                  <h2>A Fine Dining Experience</h2>

                  <p>
                    At VELORA, we bring together the finest ingredients,
                    masterful cooking and a warm atmosphere to create
                    memories that last a lifetime.
                  </p>

                  <Link to="/about" className="experience-link">
                    LEARN MORE ↗
                  </Link>
                </div>
              </div>

              <div className="col-lg-3">
                <div className="experience-features">

                  <div className="experience-feature">
                    <span>♧</span>
                    <h4>Expert Chefs</h4>
                  </div>

                  <div className="experience-feature">
                    <span>♨</span>
                    <h4>Premium Cuisine</h4>
                  </div>

                  <div className="experience-feature">
                    <span>◇</span>
                    <h4>Elegant Ambiance</h4>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* RESERVATION BANNER */}
      <section className="velora-reservation">
        <div className="container">
          <div className="reservation-content text-center">

            <span className="section-eyebrow">YOUR TABLE AWAITS</span>

            <h2>Make Every Moment Special</h2>

            <p>
              Celebrate life's beautiful moments with exceptional food
              and unforgettable hospitality.
            </p>

            <Link to="/contact" className="reservation-btn">
              RESERVE YOUR TABLE <span>↗</span>
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
