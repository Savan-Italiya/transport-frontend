import React from 'react';
import { motion } from 'framer-motion';
import './ShipmentGrid.css';

function ShipmentGrid({ shipments, onShipmentClick, onEdit, onDelete, isAdmin }) {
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="grid-container"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <div className="grid-view">
        {/* Header Row */}
        <div className="grid-header">
          <div className="grid-cell header-cell">Tracking #</div>
          <div className="grid-cell header-cell">Shipper</div>
          <div className="grid-cell header-cell">Carrier</div>
          <div className="grid-cell header-cell">From</div>
          <div className="grid-cell header-cell">To</div>
          <div className="grid-cell header-cell">Status</div>
          <div className="grid-cell header-cell">Weight</div>
          <div className="grid-cell header-cell">Rate</div>
          <div className="grid-cell header-cell">Est. Delivery</div>
          <div className="grid-cell header-cell">Actions</div>
        </div>

        {/* Data Rows */}
        {shipments.map((shipment) => (
          <motion.div 
            key={shipment.id}
            className="grid-row"
            variants={item}
            onClick={() => onShipmentClick(shipment)}
          >
            <div className="grid-cell" data-label="Tracking #">
              <span className="tracking-number">{shipment.trackingNumber}</span>
            </div>
            <div className="grid-cell" data-label="Shipper">
              <span className="cell-content">{shipment.shipperName}</span>
            </div>
            <div className="grid-cell" data-label="Carrier">
              <span className="cell-content carrier-name">{shipment.carrierName}</span>
            </div>
            <div className="grid-cell" data-label="From">
              <span className="cell-content location">{shipment.pickupLocation}</span>
            </div>
            <div className="grid-cell" data-label="To">
              <span className="cell-content location">{shipment.deliveryLocation}</span>
            </div>
            <div className="grid-cell" data-label="Status">
              <span className={`status-badge ${getStatusClass(shipment.status)}`}>
                {shipment.status}
              </span>
            </div>
            <div className="grid-cell" data-label="Weight">
              <span className="cell-content">{shipment.weight} kg</span>
            </div>
            <div className="grid-cell" data-label="Rate">
              <span className="cell-content rate">${shipment.rate}</span>
            </div>
            <div className="grid-cell" data-label="Est. Delivery">
              <span className="cell-content date">{formatDate(shipment.estimatedDelivery)}</span>
            </div>
            <div className="grid-cell actions-cell" data-label="Actions">
              <div className="action-buttons" onClick={(e) => e.stopPropagation()}>
                <button 
                  className="action-btn view-btn"
                  onClick={() => onShipmentClick(shipment)}
                  title="View Details"
                >
                  👁️
                </button>
                {isAdmin && (
                  <>
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => onEdit(shipment)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => onDelete(shipment.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default ShipmentGrid;
