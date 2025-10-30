"use client"

import { useState } from "react"
import "@/styles/shop.css"

export default function Shop({ cart, onUpdateCart }) {
  const [notification, setNotification] = useState("")

  const products = [
    { id: 1, name: "Wireless Headphones", price: 79.99, category: "Electronics", image: "/wireless-headphones.png" },
    { id: 2, name: "USB-C Cable", price: 12.99, category: "Accessories", image: "/usb-c-cable.jpg" },
    { id: 3, name: "Phone Case", price: 24.99, category: "Accessories", image: "/colorful-phone-case-display.png" },
    {
      id: 4,
      name: "Portable Charger",
      price: 49.99,
      category: "Electronics",
      image: "/portable-charger-lifestyle.png",
    },
    { id: 5, name: "Screen Protector", price: 9.99, category: "Accessories", image: "/screen-protector.png" },
    { id: 6, name: "Bluetooth Speaker", price: 59.99, category: "Electronics", image: "/bluetooth-speaker.jpg" },
  ]

  const handleAddToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id)
    let newCart

    if (existingItem) {
      newCart = cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
    } else {
      newCart = [...cart, { ...product, quantity: 1 }]
    }

    onUpdateCart(newCart)

    // Show notification
    setNotification(`${product.name} added to cart!`)
    setTimeout(() => setNotification(""), 2000)
  }

  return (
    <div className="shop-container">
      <div className="shop-header">
        <h1>Shop</h1>
        <div className="shop-header-right">
          {notification && <div className="notification">{notification}</div>}
          <span className="cart-count">Cart: {cart.length} items</span>
        </div>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image || "/placeholder.svg"} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <div className="product-footer">
                <span className="product-price">${product.price.toFixed(2)}</span>
                <button className="add-to-cart-btn" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
