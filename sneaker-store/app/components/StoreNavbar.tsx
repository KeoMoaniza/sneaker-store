"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";

type StoreNavbarProps = {
  query?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
};

export function StoreNavbar({
  query = "",
  onSearchChange,
  showSearch = false,
}: StoreNavbarProps) {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky-nav">
        <Link href="/" className="brand-block">
          <span className="brand-mark">S</span>
          <span>
            <strong>Sneaker Store</strong>
            <small>Premium picks</small>
          </span>
        </Link>

        {showSearch && (
          <label className="search-box">
            <span>🔎</span>
            <input
              value={query}
              onChange={(event) => onSearchChange?.(event.target.value)}
              placeholder="Search sneakers"
            />
          </label>
        )}

        <div className="nav-actions">
          <Link href="/" className="nav-link desktop-only">
            Home
          </Link>
          <Link href="/checkout" className="cart-pill">
            <span>🛍️</span>
            <span>Cart</span>
            <strong>{itemCount}</strong>
          </Link>
          <button type="button" className="menu-toggle" onClick={() => setMenuOpen((open) => !open)}>
            ☰
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link href="/checkout" onClick={() => setMenuOpen(false)}>
            Checkout
          </Link>
        </div>
      )}

      <style jsx global>{`
        .sticky-nav {
          position: sticky;
          top: 0;
          z-index: 40;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 14px 20px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(14px);
          border: 1px solid #e5e7eb;
          border-radius: 18px;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
          margin-bottom: 18px;
        }
        .brand-block {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 180px;
        }
        .brand-block strong {
          display: block;
          font-size: 1rem;
        }
        .brand-block small {
          display: block;
          color: #6b7280;
          font-size: 0.78rem;
        }
        .brand-mark {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: linear-gradient(135deg, #111827, #2563eb);
          color: white;
          font-weight: 800;
        }
        .search-box {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          background: #f8fafc;
          border: 1px solid #e5e7eb;
          border-radius: 999px;
          color: #64748b;
        }
        .search-box input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nav-link {
          color: #334155;
          font-weight: 600;
        }
        .cart-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: 999px;
          background: #111827;
          color: white;
          font-weight: 700;
        }
        .menu-toggle {
          display: none;
          border: none;
          border-radius: 10px;
          background: #f1f5f9;
          padding: 8px 10px;
          cursor: pointer;
        }
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 8px;
          padding: 12px 16px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          margin-bottom: 16px;
        }
        @media (max-width: 700px) {
          .sticky-nav {
            flex-wrap: wrap;
          }
          .search-box {
            order: 3;
            width: 100%;
          }
          .desktop-only {
            display: none;
          }
          .menu-toggle {
            display: inline-flex;
          }
          .mobile-menu {
            display: flex;
          }
        }
      `}</style>
    </>
  );
}
