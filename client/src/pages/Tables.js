import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tablesAPI } from '../services/api';
import './Tables.css';

const Tables = () => {
  const [tables, setTables] = useState([]);
  const [filters, setFilters] = useState({
    location: '',
    capacity: '',
    status: 'available'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTables();
  }, [filters]);

  const fetchTables = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.location) params.location = filters.location;
      if (filters.capacity) params.capacity = filters.capacity;
      if (filters.status) params.status = filters.status;
      
      const response = await tablesAPI.getAll(params);
      setTables(response.data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return '#28a745';
      case 'occupied': return '#dc3545';
      case 'reserved': return '#ffc107';
      case 'maintenance': return '#6c757d';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return <div className="loading">Loading tables...</div>;
  }

  return (
    <div className="tables-page">
      <div className="container">
        <h1>Restaurant Tables</h1>
        
        <div className="filters">
          <div className="filter-group">
            <label>Location:</label>
            <select name="location" value={filters.location} onChange={handleFilterChange}>
              <option value="">All Locations</option>
              <option value="indoor">Indoor</option>
              <option value="outdoor">Outdoor</option>
              <option value="private">Private</option>
              <option value="bar">Bar</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Min Capacity:</label>
            <select name="capacity" value={filters.capacity} onChange={handleFilterChange}>
              <option value="">Any Size</option>
              <option value="1">1+ guests</option>
              <option value="2">2+ guests</option>
              <option value="4">4+ guests</option>
              <option value="6">6+ guests</option>
              <option value="8">8+ guests</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Status:</label>
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">All Status</option>
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="reserved">Reserved</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>

        <div className="tables-grid">
          {tables.map((table) => (
            <div key={table._id} className="table-card">
              <div className="table-header">
                <h3>Table {table.tableNumber}</h3>
                <span 
                  className="status-badge" 
                  style={{ backgroundColor: getStatusColor(table.status) }}
                >
                  {table.status}
                </span>
              </div>
              
              <div className="table-details">
                <div className="detail-item">
                  <span className="label">Capacity:</span>
                  <span className="value">{table.capacity} guests</span>
                </div>
                
                <div className="detail-item">
                  <span className="label">Location:</span>
                  <span className="value">{table.location}</span>
                </div>
                
                {table.features && table.features.length > 0 && (
                  <div className="detail-item">
                    <span className="label">Features:</span>
                    <div className="features">
                      {table.features.map((feature, index) => (
                        <span key={index} className="feature-tag">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="table-actions">
                {table.status === 'available' ? (
                  <Link to={`/reserve/${table._id}`} className="reserve-btn">
                    Reserve Table
                  </Link>
                ) : (
                  <button className="unavailable-btn" disabled>
                    {table.status === 'occupied' ? 'Currently Occupied' : 
                     table.status === 'reserved' ? 'Reserved' : 'Unavailable'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {tables.length === 0 && (
          <div className="no-tables">
            <h3>No tables found</h3>
            <p>Try adjusting your filters or check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tables;
