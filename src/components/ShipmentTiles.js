import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ShipmentTiles.css';

function ShipmentTiles({ shipments, onShipmentClick, onEdit, onDelete, isAdmin }) {
  const [openMenuId, setOpenMenuId] = useState(null);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusClass = (status) => {
    const statusMap = {
      'pending': 'status-pending',
      'in-transit': 'status-in-transit',
      'delivered': 'status-delivered',
      'delayed': 'status-delayed'
    };
    return statusMap[status] || 'status-pending';
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      'pending': '⏳',
      'in-transit': '🚚',
      'delivered': '✅',
      'delayed': '⚠️'
    };
    return iconMap[status] || '📦';
  };

  const toggleMenu = (id, e) => {
    e.stopPropagation();
    setOpenMenuId(openMenuId === id ? null : id);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <motion.div 
      className="tiles-container"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {shipments.map((shipment) => (
        <motion.div
          key={shipment.id}
          className="shipment-tile"
          variants={item}
          onClick={() => onShipmentClick(shipment)}
          whileHover={{ y: -6 }}
        >
          {/* Tile Header */}
          <div className="tile-header">
            <div className="tile-tracking">
              <div className="tracking-icon">📦</div>
              <div>
                <div className="tracking-label">Tracking Number</div>
                <div className="tracking-value">{shipment.trackingNumber}</div>
              </div>
            </div>
            <div className="tile-menu-container">
              <button 
                className="tile-menu-btn"
                onClick={(e) => toggleMenu(shipment.id, e)}
              >
                ⋮
              </button>
              <AnimatePresence>
                {openMenuId === shipment.id && (
                  <motion.div
                    className="tile-menu"
                    initial={{ opacity: 0, scale: 0.9, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -10 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button 
                      className="menu-option"
                      onClick={() => {
                        onShipmentClick(shipment);
                        setOpenMenuId(null);
                      }}
                    >
                      <span>👁️</span>
                      <span>View Details</span>
                    </button>
                    {isAdmin && (
                      <>
                        <button 
                          className="menu-option"
                          onClick={() => {
                            onEdit(shipment);
                            setOpenMenuId(null);
                          }}
                        >
                          <span>✏️</span>
                          <span>Edit</span>
                        </button>
                        <button 
                          className="menu-option menu-option-danger"
                          onClick={() => {
                            onDelete(shipment.id);
                            setOpenMenuId(null);
                          }}
                        >
                          <span>🗑️</span>
                          <span>Delete</span>
                        </button>
                      </>
                    )}
                    <button 
                      className="menu-option"
                      onClick={() => setOpenMenuId(null)}
                    >
                      <span>🏴</span>
                      <span>Flag Issue</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Status Badge */}
          <div className="tile-status-row">
            <span className={`status-badge ${getStatusClass(shipment.status)}`}>
              <span>{getStatusIcon(shipment.status)}</span>
              <span>{shipment.status}</span>
            </span>
          </div>

          {/* Main Info */}
          <div className="tile-body">
            <div className="tile-info-row">
              <div className="info-item">
                <div className="info-icon">👤</div>
                <div className="info-content">
                  <div className="info-label">Shipper</div>
                  <div className="info-value">{shipment.shipperName}</div>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🚛</div>
                <div className="info-content">
                  <div className="info-label">Carrier</div>
                  <div className="info-value carrier">{shipment.carrierName}</div>
                </div>
              </div>
            </div>

            <div className="tile-route">
              <div className="route-point">
                <div className="route-icon from">📍</div>
                <div className="route-details">
                  <div className="route-label">From</div>
                  <div className="route-location">{shipment.pickupLocation}</div>
                </div>
              </div>
              <div className="route-arrow">→</div>
              <div className="route-point">
                <div className="route-icon to">📍</div>
                <div className="route-details">
                  <div className="route-label">To</div>
                  <div className="route-location">{shipment.deliveryLocation}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Stats */}
          <div className="tile-footer">
            <div className="footer-stat">
              <div className="stat-icon">⚖️</div>
              <div>
                <div className="stat-label">Weight</div>
                <div className="stat-value">{shipment.weight} kg</div>
              </div>
            </div>
            <div className="footer-stat">
              <div className="stat-icon">💰</div>
              <div>
                <div className="stat-label">Rate</div>
                <div className="stat-value rate">${shipment.rate}</div>
              </div>
            </div>
            <div className="footer-stat">
              <div className="stat-icon">📅</div>
              <div>
                <div className="stat-label">Est. Delivery</div>
                <div className="stat-value date">{formatDate(shipment.estimatedDelivery)}</div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default ShipmentTiles;
