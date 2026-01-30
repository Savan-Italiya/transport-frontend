import React from 'react';
import { motion } from 'framer-motion';
import './ShipmentDetail.css';

function ShipmentDetail({ shipment, onBack, onEdit, onDelete, isAdmin }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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

  return (
    <motion.div 
      className="detail-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
    >
      {/* Header */}
      <div className="detail-header">
        <button className="btn-back" onClick={onBack}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" />
          </svg>
          <span>Back to List</span>
        </button>
        
        {isAdmin && (
          <div className="detail-actions">
            <button className="btn btn-secondary" onClick={() => onEdit(shipment)}>
              <span>✏️</span>
              <span>Edit</span>
            </button>
            <button className="btn btn-danger" onClick={() => onDelete(shipment.id)}>
              <span>🗑️</span>
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="detail-content">
        {/* Title Section */}
        <motion.div 
          className="detail-title-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="title-icon">📦</div>
          <div className="title-content">
            <h2 className="shipment-title">Shipment Details</h2>
            <div className="tracking-display">
              <span className="tracking-label">Tracking Number:</span>
              <span className="tracking-number">{shipment.trackingNumber}</span>
            </div>
          </div>
          <span className={`status-badge large ${getStatusClass(shipment.status)}`}>
            <span>{getStatusIcon(shipment.status)}</span>
            <span>{shipment.status}</span>
          </span>
        </motion.div>

        {/* Info Grid */}
        <div className="detail-grid">
          {/* Shipper & Carrier */}
          <motion.div 
            className="detail-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-icon">👤</div>
            <div className="card-content">
              <h3 className="card-title">Shipper Information</h3>
              <div className="card-value">{shipment.shipperName}</div>
            </div>
          </motion.div>

          <motion.div 
            className="detail-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-icon">🚛</div>
            <div className="card-content">
              <h3 className="card-title">Carrier</h3>
              <div className="card-value carrier">{shipment.carrierName}</div>
            </div>
          </motion.div>

          {/* Route Information */}
          <motion.div 
            className="detail-card route-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="card-title">
              <span className="title-icon">🗺️</span>
              <span>Route Information</span>
            </h3>
            <div className="route-display">
              <div className="route-node">
                <div className="node-indicator from">
                  <div className="node-pulse"></div>
                  <div className="node-dot"></div>
                </div>
                <div className="node-details">
                  <div className="node-label">Pickup Location</div>
                  <div className="node-value">{shipment.pickupLocation}</div>
                </div>
              </div>
              <div className="route-line">
                <div className="line-progress"></div>
              </div>
              <div className="route-node">
                <div className="node-indicator to">
                  <div className="node-dot"></div>
                </div>
                <div className="node-details">
                  <div className="node-label">Delivery Location</div>
                  <div className="node-value">{shipment.deliveryLocation}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Shipment Details */}
          <motion.div 
            className="detail-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="card-icon">⚖️</div>
            <div className="card-content">
              <h3 className="card-title">Weight</h3>
              <div className="card-value weight">{shipment.weight} kg</div>
            </div>
          </motion.div>

          <motion.div 
            className="detail-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="card-icon">💰</div>
            <div className="card-content">
              <h3 className="card-title">Rate</h3>
              <div className="card-value rate">${shipment.rate}</div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div 
            className="detail-card timeline-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="card-title">
              <span className="title-icon">📅</span>
              <span>Timeline</span>
            </h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-icon">🕐</div>
                <div className="timeline-content">
                  <div className="timeline-label">Created</div>
                  <div className="timeline-value">{formatDateTime(shipment.createdAt)}</div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">📦</div>
                <div className="timeline-content">
                  <div className="timeline-label">Estimated Delivery</div>
                  <div className="timeline-value estimated">{formatDate(shipment.estimatedDelivery)}</div>
                </div>
              </div>
              {shipment.actualDelivery && (
                <div className="timeline-item">
                  <div className="timeline-icon">✅</div>
                  <div className="timeline-content">
                    <div className="timeline-label">Actual Delivery</div>
                    <div className="timeline-value delivered">{formatDateTime(shipment.actualDelivery)}</div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default ShipmentDetail;
