
import React, { useState } from "react";
import "./app.css";

const categories = [
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
  },
  {
    name: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  },
  {
    name: "Bags",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
  },
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
  },
];

const products = [
  {
    id: 1,
    name: "Classic Leather Handbag",
    category: "Bags",
    price: 2499,
    oldPrice: 3299,
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
    badge: "BEST SELLER",
  },
  {
    id: 2,
    name: "Premium Running Shoes",
    category: "Shoes",
    price: 3499,
    oldPrice: 4299,
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    badge: "POPULAR",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1999,
    oldPrice: 2599,
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    badge: "NEW",
  },
  {
    id: 4,
    name: "Modern Fashion Outfit",
    category: "Fashion",
    price: 1799,
    oldPrice: 2299,
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
    badge: "TRENDING",
  },
  {
    id: 5,
    name: "Minimal Wrist Watch",
    category: "Accessories",
    price: 2899,
    oldPrice: 3599,
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    badge: "NEW",
  },
  {
    id: 6,
    name: "Everyday Backpack",
    category: "Bags",
    price: 1599,
    oldPrice: 2199,
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    badge: "POPULAR",
  },
  {
    id: 7,
    name: "Premium Sunglasses",
    category: "Accessories",
    price: 999,
    oldPrice: 1499,
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
    badge: "SALE",
  },
  {
    id: 8,
    name: "Luxury Sneakers",
    category: "Shoes",
    price: 2999,
    oldPrice: 3999,
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
    badge: "BEST SELLER",
  },
];

function Header({ cartCount, search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <a href="#home" className="logo">
        sparco<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <nav className={menuOpen ? "navigation show-menu" : "navigation"}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
        <a href="#products" onClick={() => setMenuOpen(false)}>Shop</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>

      <div className="header-actions">
        <div className="search-box">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <a href="#products" className="cart-button">
          ♡ <span className="cart-count">{cartCount}</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">
          THE NEW COLLECTION 2026
        </span>

        <h1>
          STYLE THAT
          <br />
          SPEAKS <span>FOR YOU.</span>
        </h1>

        <p>
          Discover a world of style, quality and creativity.
          Explore our latest collections and find products
          that make every moment special.
        </p>

        <div className="hero-actions">
          <a href="#products" className="primary-button">
            SHOP COLLECTION <span>↗</span>
          </a>
          <a href="#categories" className="text-button">
            Explore Categories
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>500+</strong>
            <small>Products</small>
          </div>
          <div>
            <strong>10K+</strong>
            <small>Happy Customers</small>
          </div>
          <div>
            <strong>4.9/5</strong>
            <small>Customer Rating</small>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400"
          alt="Modern fashion shopping collection"
        />

        <div className="hero-image-overlay"></div>

        <div className="hero-image-text">
          <span>CURATED FOR YOU</span>
          <h2>Discover<br />Your Style.</h2>
        </div>

        <div className="hero-round">
          <span>NEW</span>
          <strong>2026</strong>
          <small>COLLECTION</small>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="categories section-space" id="categories">
      <div className="section-heading">
        <div>
          <span className="section-label">EXPLORE OUR STORE</span>
          <h2>Shop by Category</h2>
        </div>
        <a href="#products" className="view-link">View all ↗</a>
      </div>

      <div className="category-grid">
        {categories.map((item) => (
          <a
            href="#products"
            className="category-card"
            key={item.name}
          >
            <img src={item.image} alt={item.name} />
            <div className="category-overlay">
              <h3>{item.name}</h3>
              <span>Explore collection ↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Products({ cart, setCart, search }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const addToCart = (product) => {
    setCart((previous) => [...previous, product]);
  };

  return (
    <section className="products-section section-space" id="products">
      <div className="section-heading">
        <div>
          <span className="section-label">HANDPICKED FOR YOU</span>
          <h2>Trending Products</h2>
        </div>
        <span className="product-subtitle">
          Discover our latest arrivals
        </span>
      </div>

      <div className="filter-bar">
        {["All", "Fashion", "Shoes", "Bags", "Electronics", "Accessories"].map(
          (category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "filter active-filter" : "filter"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          )
        )}
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="product-badge">{product.badge}</span>

                <button
                  className={
                    wishlist.includes(product.id)
                      ? "wishlist liked"
                      : "wishlist"
                  }
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                >
                  {wishlist.includes(product.id) ? "♥" : "♡"}
                </button>

                <button
                  className="quick-add"
                  onClick={() => addToCart(product)}
                >
                  ADD TO CART +
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>
                <h3>{product.name}</h3>

                <div className="product-rating">
                  <span>★</span> {product.rating}
                </div>

                <div className="price-row">
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                  <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className="empty-products">
            No products found. Try another search.
          </p>
        )}
      </div>
    </section>
  );
}

function PromoBanner() {
  return (
    <section className="promo-section" id="about">
      <div className="promo-content">
        <span className="section-label">SPECIAL OFFER</span>
        <h2>Make Every<br />Purchase Special.</h2>
        <p>
          Find your favourites at exciting prices.
          Refresh your style with our latest collections.
        </p>
        <a href="#products" className="primary-button">
          EXPLORE OFFERS ↗
        </a>
      </div>

      <div className="promo-image">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200"
          alt="Fashion collection"
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#home" className="logo footer-logo">
            sparco<span>.</span>
          </a>
          <p>
            Discover your style. Shop your favourites.
            Experience shopping in a new way.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
        </div>

        <div className="footer-column">
          <h3>Information</h3>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#products">Offers</a>
        </div>

        <div className="footer-column">
          <h3>Follow Us</h3>
          <a href="#contact">Instagram</a>
          <a href="#contact">Facebook</a>
          <a href="#contact">Pinterest</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 sparcogit. All Rights Reserved.</p>
        <p>Designed for a better shopping experience.</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  return (
    <main className="page-wrapper">
      <Header
        cartCount={cart.length}
        search={search}
        setSearch={setSearch}
      />
      <Hero />
      <Categories />
      <Products
        cart={cart}
        setCart={setCart}
        search={search}
      />
      <PromoBanner />
      <Footer />
    </main>
  );
}
