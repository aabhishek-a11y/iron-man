
import React from "react";
import "./app.css";

const features = [
  { icon: "🛍️", title: "Online Shopping", color: "orange" },
  { icon: "🛒", title: "Fast Order Delivery", color: "purple" },
  { icon: "👜", title: "Exclusive Collections", color: "purple" },
  { icon: "✈️", title: "Fast & Secure Shipping", color: "purple" },
  { icon: "🛒", title: "Product Categories", color: "orange" },
  { icon: "🚴", title: "Special Offers", color: "orange" },
];

function LaptopIllustration() {
  return (
    <div className="illustration">
      <div className="orange-shape"></div>
      <div className="purple-shape"></div>
      <div className="yellow-shape"></div>

      <div className="floating-icon icon-one">✦</div>
      <div className="floating-icon icon-two">↗</div>
      <div className="floating-icon icon-three">✧</div>
      <div className="floating-icon icon-four">✦</div>

      <div className="laptop">
        <div className="laptop-screen">
          <div className="screen-top">
            <span>● ●</span>
            <span>SHOP ONLINE</span>
            <span>•••</span>
          </div>

          <div className="product-area">
            <div className="product">
              <div className="product-icon orange-product">🛍️</div>
              <div className="product-name">Fashion Collection</div>
              <div className="product-line"></div>
              <div className="product-line short"></div>
            </div>

            <div className="product">
              <div className="product-icon purple-product">👜</div>
              <div className="product-name">Latest Products</div>
              <div className="product-line"></div>
              <div className="product-line short"></div>
            </div>
          </div>
        </div>
        <div className="laptop-base"></div>
      </div>

      <div className="floating-bag">➤</div>

      <div className="person">
        <div className="person-head"></div>
        <div className="person-body"></div>
        <div className="person-leg left"></div>
        <div className="person-leg right"></div>
      </div>

      <div className="small-decoration decoration-one">◆</div>
      <div className="small-decoration decoration-two">●</div>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <a href="#" className="logo">
        <span className="logo-icon">❧</span>
        LAADNIO
      </a>

      <nav className="navigation">
        <a href="#" className="active">HOME</a>
        <a href="#features">ABOUT</a>
        <a href="#features">PRODUCTS</a>
        <a href="#features">SERVICES</a>
        <a href="#features">PORTFOLIO</a>
        <a href="#features">CONTACT</a>
      </nav>

      <a href="#features" className="header-button">
        Get Started
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <LaptopIllustration />
      </div>

      <div className="hero-right">
        <span className="hero-subtitle">DEGIRT</span>
        <span className="hero-small-title">SHOPPING EXPERIENCE</span>
        <h1>SHOPPING</h1>

        <p>
          Welcome to our online shopping platform. Discover
          amazing products, exclusive deals and the latest
          collections. Enjoy a simple and convenient shopping
          experience with us.
        </p>

        <a href="#features" className="hero-button">
          DISCOVER MORE
          <span>↗</span>
        </a>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      {features.map((item, index) => (
        <div className="feature-card" key={index}>
          <div className={`feature-icon ${item.color}`}>
            {item.icon}
          </div>

          <h3>{item.title}</h3>

          <p>
            Discover our amazing shopping services and
            enjoy a wonderful online experience.
          </p>

          <a href="#features" className={`feature-button ${item.color}`}>
            Explore More
          </a>
        </div>
      ))}
    </section>
  );
}

export default function App() {
  return (
    <main className="page-wrapper">
      <div className="website-container">
        <Header />
        <Hero />
        <Features />
      </div>
    </main>
  );
}
