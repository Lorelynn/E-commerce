"use client"

import { useState, useEffect } from "react"
import Login from "@/components/Login"
import Dashboard from "@/components/Dashboard"
import Shop from "@/components/Shop"
import Cart from "@/components/Cart"
import Checkout from "@/components/Checkout"
import Navigation from "@/components/Navigation"
import "@/styles/app.css"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("login")
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])
  const [userOrders, setUserOrders] = useState([])

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      setCurrentPage("dashboard")

      // Load user's cart and orders
      const userCart = localStorage.getItem(`cart_${userData.email}`)
      const orders = localStorage.getItem(`orders_${userData.email}`)

      if (userCart) setCart(JSON.parse(userCart))
      if (orders) setUserOrders(JSON.parse(orders))
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem("currentUser", JSON.stringify(userData))

    // Load existing cart and orders for this user
    const userCart = localStorage.getItem(`cart_${userData.email}`)
    const orders = localStorage.getItem(`orders_${userData.email}`)

    setCart(userCart ? JSON.parse(userCart) : [])
    setUserOrders(orders ? JSON.parse(orders) : [])
    setCurrentPage("dashboard")
  }

  const handleLogout = () => {
    setUser(null)
    setCart([])
    setUserOrders([])
    localStorage.removeItem("currentUser")
    setCurrentPage("login")
  }

  const handleNavigate = (page) => {
    setCurrentPage(page)
  }

  const updateCart = (newCart) => {
    setCart(newCart)
    if (user) {
      localStorage.setItem(`cart_${user.email}`, JSON.stringify(newCart))
    }
  }

  const addOrder = (orderItems, total) => {
    if (user) {
      const newOrder = {
        id: userOrders.length + 1,
        items: orderItems,
        total: total,
        date: new Date().toLocaleDateString(),
        status: "Delivered",
      }
      const updatedOrders = [...userOrders, newOrder]
      setUserOrders(updatedOrders)
      localStorage.setItem(`orders_${user.email}`, JSON.stringify(updatedOrders))
    }
  }

  const handleClearHistory = () => {
    setUserOrders([])
    if (user) {
      localStorage.removeItem(`orders_${user.email}`)
    }
  }

  return (
    <div className="app-container">
      {user && <Navigation currentPage={currentPage} onNavigate={handleNavigate} onLogout={handleLogout} />}

      <main className="main-content">
        {!user ? (
          <Login onLogin={handleLogin} />
        ) : (
          <>
            {currentPage === "dashboard" && (
              <Dashboard user={user} orders={userOrders} onClearHistory={handleClearHistory} />
            )}
            {currentPage === "shop" && <Shop cart={cart} onUpdateCart={updateCart} />}
            {currentPage === "cart" && <Cart cart={cart} onUpdateCart={updateCart} onNavigate={handleNavigate} />}
            {currentPage === "checkout" && (
              <Checkout
                cart={cart}
                user={user}
                onCheckout={(items, total) => {
                  addOrder(items, total)
                  updateCart([])
                  setCurrentPage("dashboard")
                }}
                onNavigate={handleNavigate}
              />
            )}
          </>
        )}
      </main>

    </div>
  )
}

// referensi 
// https://www.youtube.com/playlist?list=PLS1QulWo1RIapiWy8wcLD2lhrbNCJM4nx
// https://www.youtube.com/watch?v=7E6um7NGmeE
// https://www.youtube.com/watch?v=5r6lnqP4V2s
// https://www.youtube.com/watch?v=lATafp15HWA
// https://www.youtube.com/watch?v=nsQiabWcA1g

