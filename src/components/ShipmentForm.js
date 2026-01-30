import React, { useState, useEffect } from 'react';
import { useMutation, gql } from '@apollo/client';
import { motion } from 'framer-motion';
import './ShipmentForm.css';

const CREATE_SHIPMENT = gql`
  mutation CreateShipment($input: ShipmentInput!) {
    createShipment(input: $input) {
      id
      trackingNumber
    }
  }
`;

const UPDATE_SHIPMENT = gql`
  mutation UpdateShipment($id: ID!, $input: ShipmentInput!) {
    updateShipment(id: $id, input: $input) {
      id
      trackingNumber
    }
  }
`;

function ShipmentForm({ shipment, onClose }) {
  const [formData, setFormData] = useState({
    shipperName: '',
    carrierName: '',
    pickupLocation: '',
    deliveryLocation: '',
    trackingNumber: '',
    status: 'pending',
    weight: '',
    rate: '',
    estimatedDelivery: '',
    actualDelivery: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (shipment) {
      setFormData({
        shipperName: shipment.shipperName || '',
        carrierName: shipment.carrierName || '',
        pickupLocation: shipment.pickupLocation || '',
        deliveryLocation: shipment.deliveryLocation || '',
        trackingNumber: shipment.trackingNumber || '',
        status: shipment.status || 'pending',
        weight: shipment.weight || '',
        rate: shipment.rate || '',
        estimatedDelivery: shipment.estimatedDelivery?.split('T')[0] || '',
        actualDelivery: shipment.actualDelivery?.split('T')[0] || ''
      });
    }
  }, [shipment]);

  const [createShipment, { loading: creating }] = useMutation(CREATE_SHIPMENT, {
    onCompleted: () => {
      onClose();
    },
    onError: (error) => {
      setErrors({ submit: error.message });
    }
  });

  const [updateShipment, { loading: updating }] = useMutation(UPDATE_SHIPMENT, {
    onCompleted: () => {
      onClose();
    },
    onError: (error) => {
      setErrors({ submit: error.message });
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.shipperName.trim()) newErrors.shipperName = 'Shipper name is required';
    if (!formData.carrierName.trim()) newErrors.carrierName = 'Carrier name is required';
    if (!formData.pickupLocation.trim()) newErrors.pickupLocation = 'Pickup location is required';
    if (!formData.deliveryLocation.trim()) newErrors.deliveryLocation = 'Delivery location is required';
    if (!formData.trackingNumber.trim()) newErrors.trackingNumber = 'Tracking number is required';
    if (!formData.weight || formData.weight <= 0) newErrors.weight = 'Valid weight is required';
    if (!formData.rate || formData.rate <= 0) newErrors.rate = 'Valid rate is required';
    if (!formData.estimatedDelivery) newErrors.estimatedDelivery = 'Estimated delivery is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    const input = {
      ...formData,
      weight: parseFloat(formData.weight),
      rate: parseFloat(formData.rate),
      estimatedDelivery: new Date(formData.estimatedDelivery).toISOString(),
      actualDelivery: formData.actualDelivery ? new Date(formData.actualDelivery).toISOString() : null
    };
    
    if (shipment) {
      updateShipment({ variables: { id: shipment.id, input } });
    } else {
      createShipment({ variables: { input } });
    }
  };

  const loading = creating || updating;

  return (
    <motion.div 
      className="form-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className="form-container"
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="form-header">
          <div className="form-title-section">
            <div className="form-icon">📦</div>
            <h2 className="form-title">
              {shipment ? 'Edit Shipment' : 'Create New Shipment'}
            </h2>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="shipment-form">
          {errors.submit && (
            <div className="error-banner">
              <span>⚠️</span>
              <span>{errors.submit}</span>
            </div>
          )}

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="shipperName">Shipper Name *</label>
              <input
                type="text"
                id="shipperName"
                name="shipperName"
                value={formData.shipperName}
                onChange={handleChange}
                placeholder="Enter shipper name"
                className={errors.shipperName ? 'error' : ''}
              />
              {errors.shipperName && <span className="error-text">{errors.shipperName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="carrierName">Carrier Name *</label>
              <input
                type="text"
                id="carrierName"
                name="carrierName"
                value={formData.carrierName}
                onChange={handleChange}
                placeholder="Enter carrier name"
                className={errors.carrierName ? 'error' : ''}
              />
              {errors.carrierName && <span className="error-text">{errors.carrierName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="trackingNumber">Tracking Number *</label>
              <input
                type="text"
                id="trackingNumber"
                name="trackingNumber"
                value={formData.trackingNumber}
                onChange={handleChange}
                placeholder="Enter tracking number"
                className={errors.trackingNumber ? 'error' : ''}
              />
              {errors.trackingNumber && <span className="error-text">{errors.trackingNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="status">Status *</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="in-transit">In Transit</option>
                <option value="delivered">Delivered</option>
                <option value="delayed">Delayed</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="pickupLocation">Pickup Location *</label>
              <input
                type="text"
                id="pickupLocation"
                name="pickupLocation"
                value={formData.pickupLocation}
                onChange={handleChange}
                placeholder="Enter pickup location"
                className={errors.pickupLocation ? 'error' : ''}
              />
              {errors.pickupLocation && <span className="error-text">{errors.pickupLocation}</span>}
            </div>

            <div className="form-group full-width">
              <label htmlFor="deliveryLocation">Delivery Location *</label>
              <input
                type="text"
                id="deliveryLocation"
                name="deliveryLocation"
                value={formData.deliveryLocation}
                onChange={handleChange}
                placeholder="Enter delivery location"
                className={errors.deliveryLocation ? 'error' : ''}
              />
              {errors.deliveryLocation && <span className="error-text">{errors.deliveryLocation}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="weight">Weight (kg) *</label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                placeholder="Enter weight"
                step="0.01"
                min="0"
                className={errors.weight ? 'error' : ''}
              />
              {errors.weight && <span className="error-text">{errors.weight}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="rate">Rate ($) *</label>
              <input
                type="number"
                id="rate"
                name="rate"
                value={formData.rate}
                onChange={handleChange}
                placeholder="Enter rate"
                step="0.01"
                min="0"
                className={errors.rate ? 'error' : ''}
              />
              {errors.rate && <span className="error-text">{errors.rate}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="estimatedDelivery">Estimated Delivery *</label>
              <input
                type="date"
                id="estimatedDelivery"
                name="estimatedDelivery"
                value={formData.estimatedDelivery}
                onChange={handleChange}
                className={errors.estimatedDelivery ? 'error' : ''}
              />
              {errors.estimatedDelivery && <span className="error-text">{errors.estimatedDelivery}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="actualDelivery">Actual Delivery (Optional)</label>
              <input
                type="date"
                id="actualDelivery"
                name="actualDelivery"
                value={formData.actualDelivery}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="loading"></span>
                  <span>{shipment ? 'Updating...' : 'Creating...'}</span>
                </>
              ) : (
                <span>{shipment ? 'Update Shipment' : 'Create Shipment'}</span>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default ShipmentForm;
