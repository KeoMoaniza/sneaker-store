"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StoreNavbar } from "./components/StoreNavbar";
import { useCart } from "./components/CartProvider";
import type { Product } from "./data/products";

const products: Product[] = [
  {
    id: 1,
    name: "Velocity Runner",
    category: "Running",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "City Court",
    category: "Lifestyle",
    price: 69,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Train Pro",
    category: "Training",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Urban Flex",
    category: "Streetwear",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { cart, itemCount, total, addToCart, removeFromCart, updateQuantity } = useCart();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState("");
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const term = query.toLowerCase();
    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
      );
    });
  }, [query]);

  const handleCheckout = () => {
    setMessage("");
    if (!cart || cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }
    router.push("/checkout");
  };

  const handleAddToCart = (product: Product) => {
    setLoadingId(product.id);
    addToCart(product);
    setToast(`${product.name} added to cart`);
    window.setTimeout(() => setLoadingId(null), 250);
  };

  return (
    <main className="page-shell">
      <StoreNavbar query={query} onSearchChange={setQuery} showSearch />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Fresh drops • Free shipping</p>
          <h1>Step into your next favorite pair.</h1>
          <p>
            Discover elevated sneakers crafted for comfort, speed, and everyday confidence.
          </p>
          <div className="hero-actions">
            <a href="#products" className="hero-btn primary">
              Shop now
            </a>
            <a href="#cart" className="hero-btn secondary">
              View cart
            </a>
          </div>
        </div>

        <div className="hero-card">
          <p className="hero-card-label">Best seller</p>
          <h3>Urban Flex</h3>
          <p>Lightweight cushioning with all-day support.</p>
          <div className="hero-pill-row">
            <span>⚡ Fast delivery</span>
            <span>↺ Easy returns</span>
          </div>
        </div>
      </section>

      <section className="benefits-grid">
        <article className="benefit-card">
          <h4>Premium quality</h4>
          <p>Trusted materials and modern design in every release.</p>
        </article>
        <article className="benefit-card">
          <h4>Secure checkout</h4>
          <p>Simple demo checkout flow with instant order confirmation.</p>
        </article>
        <article className="benefit-card">
          <h4>Live support</h4>
          <p>Friendly assistance for sizing, shipping, and product questions.</p>
        </article>
      </section>

      <section className="content-grid" id="products">
        <div className="products-section">
          <div className="section-title">
            <div>
              <p className="eyebrow">Featured collection</p>
              <h3>Top picks for today</h3>
            </div>
            <span>{filteredProducts.length} items</span>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                  onError={(event) => {
                    const target = event.currentTarget;
                    target.src = "https://via.placeholder.com/800x600.png?text=Sneaker+Image";
                  }}
                />
                <div className="product-info">
                  <div className="product-meta">
                    <span className="pill">{product.category}</span>
                    <span className="price">${product.price}</span>
                  </div>
                  <h4>{product.name}</h4>
                  <p className="product-copy">Comfort-first design with breathable support.</p>
                  <button className="add-btn" onClick={() => handleAddToCart(product)}>
                    {loadingId === product.id ? "Adding..." : "Add to cart"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="cart-panel" id="cart">
          <div className="section-title">
            <div>
              <p className="eyebrow">Your order</p>
              <h3>Cart summary</h3>
            </div>
            <span>{itemCount} items</span>
          </div>

          {cart.length === 0 ? (
            <div className="empty-state">
              <p>Your cart is empty.</p>
              <span>Add a pair and it will appear here instantly.</span>
            </div>
          ) : (
            <div className="cart-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div>
                    <strong>{item.name}</strong>
                    <p>${item.price} each</p>
                  </div>
                  <div className="cart-actions">
                    <div className="quantity-row">
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="summary-box">
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${total}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>Free</strong>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <strong>${total}</strong>
            </div>
            <button className="checkout-btn" onClick={handleCheckout} disabled={cart.length === 0}>
              Checkout
            </button>
            {message && <p className="error-text">{message}</p>}
          </div>
        </aside>
      </section>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <h4>Sneaker Store</h4>
            <p>Premium sneakers, fast shipping, and easy returns.</p>
          </div>
          <div>
            <h5>Shop</h5>
            <ul>
              <li>Men</li>
              <li>Women</li>
              <li>New arrivals</li>
            </ul>
          </div>
          <div>
            <h5>Stay updated</h5>
            <p>Get first access to new drops and member-only offers.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSubscribed(true);
                setEmail("");
                window.setTimeout(() => setSubscribed(false), 2200);
              }}
            >
              <input
                aria-label="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
              <button type="submit">Subscribe</button>
            </form>
            {subscribed && <p className="subscribed">Subscribed!</p>}
          </div>
        </div>
      </footer>

      {toast && <div className="toast">{toast}</div>}

      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          font-family: Inter, Roboto, Arial, sans-serif;
          background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
          color: #111827;
        }
        button, input {
          font: inherit;
        }
        .page-shell {
          max-width: 1280px;
          margin: 0 auto;
          padding: 20px;
        }
        .hero {
          display: grid;
          grid-template-columns: 1.6fr 0.9fr;
          gap: 18px;
          background: linear-gradient(135deg, #111827, #1f2937 60%, #2563eb);
          color: white;
          padding: 28px;
          border-radius: 26px;
          margin: 8px 0 18px;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.16);
        }
        .hero h1 {
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          margin: 8px 0 10px;
          line-height: 1.15;
        }
        .hero-copy p {
          color: #dbeafe;
          max-width: 620px;
          line-height: 1.6;
        }
        .hero-actions {
          display: flex;
          gap: 10px;
          margin-top: 16px;
          flex-wrap: wrap;
        }
        .hero-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 16px;
          border-radius: 999px;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.2s ease;
        }
        .hero-btn:hover {
          transform: translateY(-2px);
        }
        .hero-btn.primary {
          background: white;
          color: #111827;
        }
        .hero-btn.secondary {
          background: rgba(255,255,255,0.14);
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
        }
        .hero-card {
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 20px;
          padding: 18px;
          align-self: center;
        }
        .hero-card-label {
          text-transform: uppercase;
          letter-spacing: 0.18em;
          font-size: 0.74rem;
          margin: 0 0 8px;
          color: #bfdbfe;
        }
        .hero-pill-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-top: 12px;
        }
        .hero-pill-row span {
          background: rgba(255,255,255,0.14);
          padding: 7px 10px;
          border-radius: 999px;
          font-size: 0.84rem;
        }
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 18px;
        }
        .benefit-card {
          background: white;
          border-radius: 18px;
          padding: 16px;
          box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
          border: 1px solid #e5e7eb;
        }
        .benefit-card h4 {
          margin: 0 0 6px;
        }
        .benefit-card p {
          margin: 0;
          color: #6b7280;
          line-height: 1.55;
        }
        .content-grid {
          display: grid;
          grid-template-columns: 1.7fr 0.95fr;
          gap: 18px;
          align-items: start;
        }
        .products-section,
        .cart-panel,
        .site-footer {
          background: white;
          border-radius: 24px;
          padding: 18px;
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
          border: 1px solid #e5e7eb;
        }
        .section-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
          gap: 10px;
        }
        .section-title h3 {
          margin: 4px 0 0;
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .product-card {
          border: 1px solid #e5e7eb;
          border-radius: 20px;
          overflow: hidden;
          background: #f8fafc;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 35px rgba(15, 23, 42, 0.12);
        }
        .product-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          display: block;
          background: #e2e8f0;
        }
        .product-info {
          padding: 14px;
        }
        .product-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .pill {
          background: #e0f2fe;
          color: #0369a1;
          padding: 4px 8px;
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 700;
        }
        .price {
          font-weight: 800;
          color: #111827;
        }
        .product-info h4 {
          margin: 0 0 6px;
          font-size: 1rem;
        }
        .product-copy {
          margin: 0 0 12px;
          color: #64748b;
          line-height: 1.5;
          font-size: 0.92rem;
        }
        .add-btn,
        .checkout-btn,
        .remove-btn,
        .quantity-row button {
          border: none;
          border-radius: 999px;
          cursor: pointer;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }
        .add-btn:hover,
        .checkout-btn:hover,
        .remove-btn:hover,
        .quantity-row button:hover {
          transform: translateY(-1px);
        }
        .add-btn {
          width: 100%;
          padding: 10px 12px;
          background: #111827;
          color: white;
          font-weight: 700;
        }
        .empty-state {
          padding: 12px 0 8px;
          color: #6b7280;
        }
        .empty-state p {
          margin: 0 0 4px;
          color: #111827;
          font-weight: 700;
        }
        .cart-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 16px;
        }
        .cart-item {
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          padding: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }
        .cart-item p {
          margin: 4px 0 0;
          color: #64748b;
        }
        .cart-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }
        .quantity-row {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #e5e7eb;
          border-radius: 999px;
          padding: 3px;
        }
        .quantity-row button {
          width: 26px;
          height: 26px;
          background: #f3f4f6;
        }
        .remove-btn {
          padding: 6px 10px;
          background: #fee2e2;
          color: #991b1b;
          font-size: 0.84rem;
        }
        .summary-box {
          border-top: 1px solid #e5e7eb;
          padding-top: 12px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          color: #475569;
        }
        .total-row {
          font-weight: 800;
          color: #111827;
          font-size: 1.02rem;
          margin-top: 10px;
        }
        .checkout-btn {
          width: 100%;
          margin-top: 10px;
          padding: 10px 12px;
          background: #2563eb;
          color: white;
          font-weight: 700;
        }
        .checkout-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }
        .error-text {
          color: #dc2626;
          margin-top: 10px;
        }
        .site-footer {
          margin-top: 20px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr;
          gap: 16px;
        }
        .site-footer h4,
        .site-footer h5 {
          margin: 0 0 8px;
        }
        .site-footer p,
        .site-footer li {
          color: #64748b;
          line-height: 1.5;
        }
        .site-footer ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .site-footer input {
          width: 100%;
          padding: 10px 12px;
          margin-top: 8px;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
        }
        .site-footer button {
          margin-top: 8px;
          padding: 10px 12px;
          border: none;
          border-radius: 10px;
          background: #111827;
          color: white;
          cursor: pointer;
          font-weight: 700;
        }
        .subscribed {
          color: #16a34a;
          margin-top: 8px;
        }
        .toast {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 50;
          background: #111827;
          color: white;
          padding: 12px 14px;
          border-radius: 999px;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);
        }
        @media (max-width: 900px) {
          .hero,
          .content-grid,
          .benefits-grid,
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .product-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .page-shell {
            padding: 14px;
          }
          .hero {
            padding: 20px;
          }
          .cart-item {
            flex-direction: column;
            align-items: flex-start;
          }
          .cart-actions {
            align-items: flex-start;
          }
        }
      `}</style>
    </main>
  );
}
