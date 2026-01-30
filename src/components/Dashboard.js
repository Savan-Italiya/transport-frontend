import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import { motion, AnimatePresence } from 'framer-motion';
import './Dashboard.css';
import ShipmentGrid from './ShipmentGrid';
import ShipmentTiles from './ShipmentTiles';
import ShipmentDetail from './ShipmentDetail';
import ShipmentForm from './ShipmentForm';

const GET_SHIPMENTS = gql`
  query GetShipments($page: Int, $limit: Int, $sortBy: String, $sortOrder: String, $status: String) {
    shipments(page: $page, limit: $limit, sortBy: $sortBy, sortOrder: $sortOrder, status: $status) {
      shipments {
        id
        shipperName
        carrierName
        pickupLocation
        deliveryLocation
        trackingNumber
        status
        weight
        rate
        estimatedDelivery
        actualDelivery
        createdAt
      }
      totalCount
      currentPage
      totalPages
    }
  }
`;

const DELETE_SHIPMENT = gql`
  mutation DeleteShipment($id: ID!) {
    deleteShipment(id: $id)
  }
`;

function Dashboard({ onLogout }) {
  const [viewMode, setViewMode] = useState('grid');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingShipment, setEditingShipment] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [statusFilter, setStatusFilter] = useState('');

  const userRole = localStorage.getItem('role') || 'employee';
  const isAdmin = userRole === 'admin';

  const { loading, error, data, refetch } = useQuery(GET_SHIPMENTS, {
    variables: {
      page: currentPage,
      limit: 10,
      sortBy,
      sortOrder,
      status: statusFilter || undefined
    }
  });

  const [deleteShipment] = useMutation(DELETE_SHIPMENT, {
    onCompleted: () => {
      refetch();
    }
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      deleteShipment({ variables: { id } });
    }
  };

  const handleEdit = (shipment) => {
    setEditingShipment(shipment);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingShipment(null);
    refetch();
  };

  const handleShipmentClick = (shipment) => {
    setSelectedShipment(shipment);
  };

  const handleBack = () => {
    setSelectedShipment(null);
  };

  const menuItems = [
    { 
      name: 'Dashboard', 
      icon: '📊', 
      active: true,
      subItems: [
        { name: 'Overview', icon: '📈' },
        { name: 'Analytics', icon: '📉' }
      ]
    },
    { 
      name: 'Shipments', 
      icon: '📦', 
      active: false,
      subItems: [
        { name: 'Active', icon: '🚚' },
        { name: 'Delivered', icon: '✅' },
        { name: 'Pending', icon: '⏳' }
      ]
    },
    { name: 'Carriers', icon: '🚛', active: false },
    { name: 'Routes', icon: '🗺️', active: false },
    { 
      name: 'Reports', 
      icon: '📋', 
      active: false,
      subItems: [
        { name: 'Monthly', icon: '📅' },
        { name: 'Quarterly', icon: '📆' }
      ]
    },
    { name: 'Settings', icon: '⚙️', active: false }
  ];

  const horizontalMenuItems = [
    { name: 'Home', icon: '🏠' },
    { name: 'Track', icon: '🔍' },
    { name: 'Schedule', icon: '📅' },
    { name: 'Notifications', icon: '🔔', badge: 3 }
  ];

  return (
    <div className="dashboard-container">
      {/* Hamburger Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div 
              className="sidebar-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside 
              className="sidebar"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25 }}
            >
              <div className="sidebar-header">
                <div className="sidebar-logo">
                  <div className="logo-icon-small">
                    <svg viewBox="0 0 100 100" width="40" height="40">
                      <defs>
                        <linearGradient id="sidebarLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00d9ff" />
                          <stop offset="100%" stopColor="#7c3aed" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M20 50 L40 30 L60 50 L40 70 Z M60 50 L80 30 L80 70 Z" 
                        fill="url(#sidebarLogoGradient)"
                      />
                    </svg>
                  </div>
                  <span>NEXUS</span>
                </div>
                <button className="close-sidebar" onClick={() => setMenuOpen(false)}>
                  ✕
                </button>
              </div>
              
              <nav className="sidebar-nav">
                {menuItems.map((item, index) => (
                  <div key={index}>
                    <div className={`nav-item ${item.active ? 'active' : ''}`}>
                      <span className="nav-icon">{item.icon}</span>
                      <span className="nav-label">{item.name}</span>
                      {item.subItems && <span className="nav-arrow">›</span>}
                    </div>
                    {item.subItems && (
                      <div className="sub-menu">
                        {item.subItems.map((subItem, subIndex) => (
                          <div key={subIndex} className="nav-item sub-item">
                            <span className="nav-icon">{subItem.icon}</span>
                            <span className="nav-label">{subItem.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
              
              <div className="sidebar-footer">
                <div className="user-info">
                  <div className="user-avatar">
                    {isAdmin ? '👑' : '👤'}
                  </div>
                  <div className="user-details">
                    <div className="user-name">{isAdmin ? 'Admin' : 'Employee'}</div>
                    <div className="user-role">{userRole}</div>
                  </div>
                </div>
                <button className="btn-logout" onClick={onLogout}>
                  <span>Logout</span>
                  <span>🚪</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="main-content">
        {/* Top Bar */}
        <header className="top-bar">
          <div className="top-bar-left">
            <button className="hamburger-btn" onClick={() => setMenuOpen(true)}>
              <span></span>
              <span></span>
              <span></span>
            </button>
            <h1 className="page-title">
              <span className="title-icon">⚡</span>
              Shipment Command Center
            </h1>
          </div>
          
          <div className="top-bar-right">
            <div className="user-badge">
              <span className={`role-indicator ${userRole}`}></span>
              <span>{userRole.toUpperCase()}</span>
            </div>
          </div>
        </header>

        {/* Horizontal Menu */}
        <nav className="horizontal-menu">
          {horizontalMenuItems.map((item, index) => (
            <div key={index} className="h-menu-item">
              <span className="h-menu-icon">{item.icon}</span>
              <span className="h-menu-label">{item.name}</span>
              {item.badge && <span className="h-menu-badge">{item.badge}</span>}
            </div>
          ))}
        </nav>

        {/* Content Area */}
        <div className="content-area">
          {!selectedShipment && !showForm && (
            <>
              {/* Controls */}
              <motion.div 
                className="controls-bar"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="controls-left">
                  <div className="view-switcher">
                    <button 
                      className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      title="Grid View"
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M3 3h6v6H3V3zm8 0h6v6h-6V3zM3 11h6v6H3v-6zm8 0h6v6h-6v-6z" />
                      </svg>
                    </button>
                    <button 
                      className={`view-btn ${viewMode === 'tiles' ? 'active' : ''}`}
                      onClick={() => setViewMode('tiles')}
                      title="Tile View"
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M3 3h14v3H3V3zm0 5h14v3H3V8zm0 5h14v3H3v-3z" />
                      </svg>
                    </button>
                  </div>

                  <select 
                    className="filter-select"
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                  >
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in-transit">In Transit</option>
                    <option value="delivered">Delivered</option>
                    <option value="delayed">Delayed</option>
                  </select>

                  <select 
                    className="sort-select"
                    value={`${sortBy}-${sortOrder}`}
                    onChange={(e) => {
                      const [field, order] = e.target.value.split('-');
                      setSortBy(field);
                      setSortOrder(order);
                    }}
                  >
                    <option value="createdAt-desc">Newest First</option>
                    <option value="createdAt-asc">Oldest First</option>
                    <option value="rate-desc">Highest Rate</option>
                    <option value="rate-asc">Lowest Rate</option>
                    <option value="estimatedDelivery-asc">Delivery Date</option>
                  </select>
                </div>

                {isAdmin && (
                  <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                    <span>+</span>
                    <span>Add Shipment</span>
                  </button>
                )}
              </motion.div>

              {/* Stats Cards */}
              <motion.div 
                className="stats-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <div className="stat-card">
                  <div className="stat-icon" style={{background: 'linear-gradient(135deg, #10ff8e, #0d8f5a)'}}>📦</div>
                  <div className="stat-content">
                    <div className="stat-label">Total Shipments</div>
                    <div className="stat-value">{data?.shipments.totalCount || 0}</div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon" style={{background: 'linear-gradient(135deg, #00d9ff, #0088cc)'}}>🚚</div>
                  <div className="stat-content">
                    <div className="stat-label">In Transit</div>
                    <div className="stat-value">
                      {data?.shipments.shipments.filter(s => s.status === 'in-transit').length || 0}
                    </div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon" style={{background: 'linear-gradient(135deg, #ffa502, #cc8400)'}}>⏳</div>
                  <div className="stat-content">
                    <div className="stat-label">Pending</div>
                    <div className="stat-value">
                      {data?.shipments.shipments.filter(s => s.status === 'pending').length || 0}
                    </div>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon" style={{background: 'linear-gradient(135deg, #7c3aed, #5a2bb0)'}}>✅</div>
                  <div className="stat-content">
                    <div className="stat-label">Delivered</div>
                    <div className="stat-value">
                      {data?.shipments.shipments.filter(s => s.status === 'delivered').length || 0}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Shipments View */}
              {loading ? (
                <div className="loading-container">
                  <div className="loading-spinner"></div>
                  <p>Loading shipments...</p>
                </div>
              ) : error ? (
                <div className="error-container">
                  <p>Error loading shipments: {error.message}</p>
                </div>
              ) : viewMode === 'grid' ? (
                <ShipmentGrid 
                  shipments={data.shipments.shipments}
                  onShipmentClick={handleShipmentClick}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isAdmin={isAdmin}
                />
              ) : (
                <ShipmentTiles 
                  shipments={data.shipments.shipments}
                  onShipmentClick={handleShipmentClick}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isAdmin={isAdmin}
                />
              )}

              {/* Pagination */}
              {data && data.shipments.totalPages > 1 && (
                <div className="pagination">
                  <button 
                    className="btn btn-secondary"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    ← Previous
                  </button>
                  <span className="page-info">
                    Page {currentPage} of {data.shipments.totalPages}
                  </span>
                  <button 
                    className="btn btn-secondary"
                    disabled={currentPage === data.shipments.totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}

          {selectedShipment && (
            <ShipmentDetail 
              shipment={selectedShipment}
              onBack={handleBack}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isAdmin={isAdmin}
            />
          )}

          {showForm && (
            <ShipmentForm 
              shipment={editingShipment}
              onClose={handleFormClose}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
