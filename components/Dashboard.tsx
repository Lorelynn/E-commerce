"use client"

import { useState } from "react"
import "@/styles/dashboard.css"

export default function Dashboard({ user, orders, onClearHistory }) {
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = orders.length

  const handleClearHistory = () => {
    setShowConfirmModal(true)
  }

  const confirmClearHistory = () => {
    onClearHistory()
    setShowConfirmModal(false)
  }

  const cancelClearHistory = () => {
    setShowConfirmModal(false)
  }

  return (
    <div className="dashboard-container">
      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Clear Order History</h2>
              <button className="modal-close" onClick={cancelClearHistory}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to clear all order history?</p>
              <p className="warning-text">This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={cancelClearHistory}>
                Cancel
              </button>
              <button className="btn-confirm-delete" onClick={confirmClearHistory}>
                Clear History
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="dashboard-header">
        <h1>Welcome, {user.name}!</h1>
        <p>Here's your account overview</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Account Information</h3>
          <div className="info-item">
            <span className="label">Email:</span>
            <span className="value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="label">Member Since:</span>
            <span className="value">{user.joinDate}</span>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Quick Stats</h3>
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">{totalOrders}</div>
              <div className="stat-label">Total Orders</div>
            </div>
            <div className="stat">
              <div className="stat-number">${totalSpent.toFixed(2)}</div>
              <div className="stat-label">Total Spent</div>
            </div>
          </div>
          <button className="clear-history-btn" onClick={handleClearHistory}>
            Clear History
          </button>
        </div>
      </div>

      <div className="orders-section">
        <h2>Recent Orders</h2>
        {orders.length === 0 ? (
          <p className="no-orders">No orders yet. Start shopping!</p>
        ) : (
          <div className="orders-table">
            <div className="table-header">
              <div className="col-product">Products</div>
              <div className="col-date">Date</div>
              <div className="col-amount">Amount</div>
              <div className="col-status">Status</div>
            </div>
            {orders.map((order) => (
              <div key={order.id} className="table-row">
                <div className="col-product">{order.items.map((item) => item.name).join(", ")}</div>
                <div className="col-date">{order.date}</div>
                <div className="col-amount">${order.total.toFixed(2)}</div>
                <div className="col-status">
                  <span className="status-badge delivered">{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
