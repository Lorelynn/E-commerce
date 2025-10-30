"use client"

import "@/styles/navigation.css"

export default function Navigation({ currentPage, onNavigate, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">E-Commerce Store</div>
        <div className="nav-links">
          <button
            className={`nav-link ${currentPage === "dashboard" ? "active" : ""}`}
            onClick={() => onNavigate("dashboard")}
          >
            Dashboard
          </button>
          <button className={`nav-link ${currentPage === "shop" ? "active" : ""}`} onClick={() => onNavigate("shop")}>
            Shop
          </button>
          <button className={`nav-link ${currentPage === "cart" ? "active" : ""}`} onClick={() => onNavigate("cart")}>
            Cart
          </button>
          <button className="nav-link logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
