import { Link } from "react-router-dom";
import "./Home.css";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function Home({ products = [], onAddToCart }) {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-tag"><span /> YOUR NEXT FAVORITE IS HERE</div>
          <h1>Good finds.<br /><span>Easy shopping.</span></h1>
          <p>Thoughtful everyday essentials, all in one place. Browse our collection and make your day a little better.</p>
          <div className="hero-actions">
            <Link to="/products" className="shop-btn">Shop the collection <span aria-hidden="true">→</span></Link>
            <span className="hero-note">Simple picks, happy days.</span>
          </div>
          <div className="hero-stats">
            <div><strong>Fresh</strong><span>finds for every day</span></div>
            <div><strong>Easy</strong><span>from browse to bag</span></div>
            <div><strong>For you</strong><span>curated essentials</span></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Featured products">
          <div className="hero-glow" />
          <div className="hero-product hero-product-main"><span>🎧</span><strong>Sound that moves with you</strong></div>
          <div className="hero-product hero-product-small"><span>☕</span><strong>Slow morning ritual</strong></div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-sticker">EASY<br />DOES IT</div>
        </div>
      </section>

      <section className="home-featured">
        <div className="home-section-heading">
          <div><div className="eyebrow">Picked for you</div><h2>Everyday favorites</h2></div>
          <Link to="/products" className="inline-link">View all products <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-product-grid">
          {featuredProducts.map((product) => (
            <article className="home-product-card" key={product.id}>
              <div className={`home-product-art ${product.color}`} aria-hidden="true">{product.icon}</div>
              <div className="home-product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <div className="home-product-bottom">
                  <strong>{formatPrice(product.price)}</strong>
                  <button type="button" onClick={() => onAddToCart(product)}>Add to cart</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
