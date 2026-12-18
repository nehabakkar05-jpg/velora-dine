
import React from "react";
import { Link } from "react-router-dom";
import "./menu.css";

const menuItems = [
  {
    category: "STARTERS",
    name: "Creamy Mushroom Soup",
    description: "Rich creamy soup with fresh mushrooms and herbs.",
    price: "Rs. 850",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "STARTERS",
    name: "Golden Garlic Bread",
    description: "Freshly baked bread with garlic butter and herbs.",
    price: "Rs. 650",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "MAIN COURSE",
    name: "Grilled Steak",
    description: "Tender grilled steak served with signature sauce.",
    price: "Rs. 2,850",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "MAIN COURSE",
    name: "Classic Chicken",
    description: "Perfectly seasoned chicken with fresh vegetables.",
    price: "Rs. 1,950",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "PASTA",
    name: "Creamy Alfredo Pasta",
    description: "Silky parmesan cream sauce with perfectly cooked pasta.",
    price: "Rs. 1,650",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "PASTA",
    name: "Classic Italian Pasta",
    description: "Traditional Italian flavors with fresh herbs and sauce.",
    price: "Rs. 1,550",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "DESSERTS",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a rich molten center.",
    price: "Rs. 950",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "DESSERTS",
    name: "Classic Cheesecake",
    description: "Smooth and creamy cheesecake with a buttery crust.",
    price: "Rs. 1,050",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85",
  },
];

const categories = ["ALL", "STARTERS", "MAIN COURSE", "PASTA", "DESSERTS"];

function Menu() {
  const [activeCategory, setActiveCategory] = React.useState("ALL");

  const filteredItems =
    activeCategory === "ALL"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="velora-menu">

      {/* MENU HERO */}
      <section className="menu-hero">
        <div className="menu-hero-content">
          <span className="menu-eyebrow">A JOURNEY OF TASTE</span>
          <h1>Our <span>Menu</span></h1>
          <p>
            Crafted with passion, served with elegance.
            Discover flavors that turn every meal into a memorable experience.
          </p>
        </div>
      </section>

      {/* MENU INTRO */}
      <section className="menu-intro">
        <span className="menu-gold-label">THE ART OF DINING</span>
        <h2>Exceptional Flavors.<br />Unforgettable Moments.</h2>
        <p>
          From delightful starters to indulgent desserts, every dish at
          VELORA is thoughtfully prepared using fresh ingredients and
          inspired by a passion for fine dining.
        </p>
      </section>

      {/* CATEGORY FILTER */}
      <section className="menu-list-section">
        <div className="menu-category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FOOD CARDS */}
        <div className="menu-food-grid">
          {filteredItems.map((item, index) => (
            <div className="menu-food-card" key={index}>
              <div className="menu-food-image">
                <img src={item.image} alt={item.name} />
                <span className="menu-food-category">{item.category}</span>
              </div>

              <div className="menu-food-content">
                <div className="menu-food-heading">
                  <h3>{item.name}</h3>
                  <span className="menu-food-price">{item.price}</span>
                </div>

                <p>{item.description}</p>

                <div className="menu-card-bottom">
                  <span className="menu-gold-line"></span>
                  <span className="menu-food-star">✦ VELORA SPECIAL</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CHEF SPECIAL */}
      <section className="menu-chef-special">
        <div className="menu-chef-image">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85"
            alt="Chef special dining experience"
          />
        </div>

        <div className="menu-chef-content">
          <span className="menu-gold-label">MADE WITH PASSION</span>
          <h2>Every Dish Tells<br />A Beautiful Story</h2>
          <p>
            Our culinary team brings together fresh ingredients,
            creativity, and carefully balanced flavors to create
            a dining experience worth remembering.
          </p>
          <Link to="/contact" className="menu-reserve-btn">
            Reserve Your Table →
          </Link>
        </div>
      </section>

      {/* MENU CTA */}
      <section className="menu-cta">
        <span className="menu-gold-label">YOUR TABLE IS WAITING</span>
        <h2>Make Your Next Meal Extraordinary</h2>
        <p>Join us for a beautiful evening filled with flavor and elegance.</p>
        <Link to="/contact" className="menu-cta-btn">
          Contact & Reservations
        </Link>
      </section>

    </div>
  );
}

export default Menu;
