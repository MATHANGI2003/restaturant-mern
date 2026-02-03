import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tablesAPI, reservationsAPI } from '../services/api';
import './ReserveTable.css';

const ReserveTable = () => {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const [table, setTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    partySize: '',
    duration: 120,
    specialRequests: '',
    contactPhone: ''
  });

  useEffect(() => {
    fetchTable();
  }, [tableId]);

  const fetchTable = async () => {
    try {
      const response = await tablesAPI.getById(tableId);
      setTable(response.data);
    } catch (error) {
      setError('Table not found');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const reservationData = {
        table: tableId,
        date: formData.date,
        time: formData.time,
        partySize: parseInt(formData.partySize),
        duration: parseInt(formData.duration),
        specialRequests: formData.specialRequests,
        contactPhone: formData.contactPhone
      };

      const response = await reservationsAPI.create(reservationData);
      navigate('/reservation-success', { state: { reservation: response.data } });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create reservation');
    } finally {
      setSubmitting(false);
    }
  };

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 11; hour <= 22; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    return slots;
  };

  // Set minimum date to today
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (loading) {
    return <div className="loading">Loading table information...</div>;
  }

  if (!table) {
    return <div className="error">Table not found</div>;
  }

  if (table.status !== 'available') {
    return (
      <div className="table-unavailable">
        <h2>Table Not Available</h2>
        <p>Table {table.tableNumber} is currently {table.status}.</p>
        <button onClick={() => navigate('/tables')} className="back-btn">
          Back to Tables
        </button>
      </div>
    );
  }

  return (
    <div className="reserve-table-page">
      <div className="container">
        <div className="reserve-container">
          <div className="table-info">
            <h2>Reserve Table {table.tableNumber}</h2>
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
                      <span key={index} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="reservation-form">
            <h3>Make a Reservation</h3>
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={getMinDate()}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">Time *</label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select time</option>
                    {generateTimeSlots().map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="partySize">Party Size *</label>
                  <select
                    id="partySize"
                    name="partySize"
                    value={formData.partySize}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select party size</option>
                    {Array.from({ length: table.capacity }, (_, i) => i + 1).map(size => (
                      <option key={size} value={size}>{size} {size === 1 ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="duration">Duration (minutes)</label>
                  <select
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                  >
                    <option value="60">1 hour</option>
                    <option value="90">1.5 hours</option>
                    <option value="120">2 hours</option>
                    <option value="150">2.5 hours</option>
                    <option value="180">3 hours</option>
                    <option value="240">4 hours</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contactPhone">Contact Phone *</label>
                <input
                  type="tel"
                  id="contactPhone"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Any special requirements or preferences..."
                ></textarea>
              </div>

              <div className="form-actions">
                <button type="button" onClick={() => navigate('/tables')} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? 'Reserving...' : 'Confirm Reservation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReserveTable;
