import { useMemo, useState } from "react";
import "./Products.css";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function Products({ products = [], onAddToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const categories = useMemo(
    () => ["All categories", ...new Set(products.map((product) => product.category))],
    [products],
  );
  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = category === "All categories" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="page-shell">
      <header className="products-heading">
        <div className="page-heading">
          <div className="eyebrow">The EasyBuy collection</div>
          <h1>Find your next favorite</h1>
          <p>Everyday essentials picked to make life a little easier.</p>
        </div>
        <div className="product-filters">
          <label className="search-field">
            <span className="visually-hidden">Search products</span>
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label>
            <span className="visually-hidden">Filter by category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
      </header>

      <div className="catalog-count">
        {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
      </div>

      {visibleProducts.length === 0 ? (
        <div className="empty-state">
          <h2>No products found</h2>
          <p>Try a different search or category.</p>
        </div>
      ) : (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className={`product-art ${product.color}`} aria-hidden="true">{product.icon}</div>
              <div className="product-details">
                <div className="product-category">{product.category}</div>
                <h2>{product.name}</h2>
                <p className="product-description">{product.description}</p>
                <div className="product-stock">
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </div>
                <div className="product-card-bottom">
                  <strong>{formatPrice(product.price)}</strong>
                  <button
                    type="button"
                    className="add-cart-button"
                    disabled={product.stock === 0}
                    onClick={() => onAddToCart(product)}
                  >Add to cart</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;
