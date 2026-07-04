"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { StoreNavbar } from "../components/StoreNavbar";
import { useCart } from "../components/CartProvider";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, total, removeFromCart, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({ name: "", address: "", phone: "" });

  const handlePlaceOrder = () => {
    if (isSubmitting) return;
    if (!cart || cart.length === 0) return;
    if (!form.name || !form.address || !form.phone) return;

    setIsSubmitting(true);

    window.setTimeout(() => {
      clearCart();
      setSuccess("Order placed successfully!");
      setIsSubmitting(false);

      window.setTimeout(() => {
        router.push("/");
      }, 1200);
    }, 800);
  };

  return (
    <div className="page-shell">
      <StoreNavbar />

      <main className="checkout-shell">
        <section className="checkout-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Checkout</p>
              <h1>Review your order</h1>
            </div>
            <Link href="/" className="secondary-btn">
              Continue shopping
            </Link>
          </div>

          {(!cart || cart.length === 0) ? (
            <div className="empty-state">
              <h2>Your cart is empty</h2>
              <p>Add items to your cart to proceed.</p>
            </div>
          ) : (
            <div className="checkout-grid">
              <div className="form-card">
                <h3>Delivery details</h3>
                <label>
                  Full name
                  <input
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Alex Morgan"
                  />
                </label>
                <label>
                  Address
                  <input
                    value={form.address}
                    onChange={(event) => setForm({ ...form, address: event.target.value })}
                    placeholder="123 Market Street"
                  />
                </label>
                <label>
                  Phone
                  <input
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    placeholder="(555) 123-4567"
                  />
                </label>
              </div>

              <div className="summary-card">
                <h3>Order summary</h3>
                <div className="checkout-list">
                  {cart.map((item) => (
                    <div key={item.id} className="checkout-item">
                      <div>
                        <strong>{item.name}</strong>
                        <p>{item.quantity} × ${item.price}</p>
                      </div>
                      <div className="checkout-actions">
                        <strong>${item.price * item.quantity}</strong>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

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
                  <button className="primary-btn" onClick={handlePlaceOrder} disabled={isSubmitting}>
                    {isSubmitting ? "Placing order..." : "Place Order (Demo)"}
                  </button>
                  {success && <p className="success-text">{success}</p>}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <style jsx global>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: Inter, Roboto, Arial, sans-serif;
          background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
          color: #111827;
        }
        .page-shell {
          max-width: 1280px;
          margin: 0 auto;
          padding: 20px;
        }
        .checkout-shell {
          margin-top: 8px;
        }
        .checkout-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 24px;
          padding: 20px;
          box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
        }
        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          gap: 12px;
        }
        .eyebrow {
          margin: 0 0 4px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-size: 0.74rem;
          color: #6b7280;
        }
        .secondary-btn,
        .primary-btn,
        .remove-btn {
          border: none;
          border-radius: 999px;
          cursor: pointer;
          font-weight: 700;
        }
        .secondary-btn {
          padding: 8px 12px;
          background: #f3f4f6;
          color: #111827;
          text-decoration: none;
        }
        .checkout-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 16px;
        }
        .form-card,
        .summary-card {
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 16px;
          background: #f8fafc;
        }
        .form-card h3,
        .summary-card h3 {
          margin: 0 0 12px;
        }
        .form-card label {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 10px;
          font-weight: 600;
          color: #334155;
        }
        .form-card input {
          padding: 10px 12px;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          outline: none;
        }
        .checkout-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 12px;
        }
        .checkout-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 10px 12px;
          background: white;
        }
        .checkout-item p {
          margin: 4px 0 0;
          color: #64748b;
        }
        .checkout-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 6px;
        }
        .remove-btn {
          padding: 6px 10px;
          background: #fee2e2;
          color: #991b1b;
        }
        .summary-box {
          border-top: 1px solid #e5e7eb;
          padding-top: 12px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .total-row {
          font-weight: 800;
          color: #111827;
          margin-top: 10px;
        }
        .primary-btn {
          width: 100%;
          padding: 10px 12px;
          background: #2563eb;
          color: white;
          margin-top: 10px;
        }
        .primary-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .success-text {
          color: #16a34a;
          margin-top: 10px;
        }
        .empty-state {
          padding: 12px 0;
        }
        .empty-state h2 {
          margin: 0 0 6px;
        }
        @media (max-width: 800px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
