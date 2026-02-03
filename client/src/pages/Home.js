import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tablesAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAvailableTables();
  }, []);

  const fetchAvailableTables = async () => {
    try {
      const response = await tablesAPI.getAll({ status: 'available' });
      setTables(response.data);
    } catch (error) {
      console.error('Error fetching tables:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to Our Restaurant</h1>
          <p>Reserve your perfect table for an unforgettable dining experience</p>
          <Link to="/tables" className="cta-button">
            View Available Tables
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🍷</div>
              <h3>Fine Dining</h3>
              <p>Experience exquisite cuisine in an elegant atmosphere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Group Friendly</h3>
              <p>Tables available for parties of all sizes</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌟</div>
              <h3>Exceptional Service</h3>
              <p>Our staff ensures you have a memorable experience</p>
            </div>
          </div>
        </div>
      </div>

      <div className="available-tables">
        <div className="container">
          <h2>Available Tables</h2>
          <div className="tables-preview">
            {tables.slice(0, 6).map((table) => (
              <div key={table._id} className="table-preview-card">
                <h3>Table {table.tableNumber}</h3>
                <p>Capacity: {table.capacity} guests</p>
                <p>Location: {table.location}</p>
                <Link to={`/reserve/${table._id}`} className="reserve-btn">
                  Reserve Now
                </Link>
              </div>
            ))}
          </div>
          {tables.length > 6 && (
            <div className="view-all">
              <Link to="/tables" className="view-all-btn">
                View All Tables ({tables.length})
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
