import React, { useState, useEffect } from 'react';
import { reservationsAPI } from '../services/api';
import './MyReservations.css';

const MyReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const response = await reservationsAPI.getMy();
      setReservations(response.data);
    } catch (error) {
      setError('Failed to fetch reservations');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelReservation = async (reservationId) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      try {
        await reservationsAPI.cancel(reservationId);
        setReservations(reservations.map(res => 
          res._id === reservationId 
            ? { ...res, status: 'cancelled' }
            : res
        ));
      } catch (error) {
        setError('Failed to cancel reservation');
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107';
      case 'confirmed': return '#28a745';
      case 'cancelled': return '#dc3545';
      case 'completed': return '#6c757d';
      default: return '#6c757d';
    }
  };

  const isUpcoming = (date, time) => {
    const reservationDateTime = new Date(`${date}T${time}`);
    return reservationDateTime > new Date();
  };

  if (loading) {
    return <div className="loading">Loading your reservations...</div>;
  }

  return (
    <div className="my-reservations">
      <div className="container">
        <h1>My Reservations</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        {reservations.length === 0 ? (
          <div className="no-reservations">
            <h3>No Reservations Found</h3>
            <p>You haven't made any reservations yet.</p>
            <button 
              onClick={() => window.location.href = '/tables'}
              className="browse-tables-btn"
            >
              Browse Available Tables
            </button>
          </div>
        ) : (
          <div className="reservations-list">
            {reservations.map((reservation) => {
              const upcoming = isUpcoming(reservation.date, reservation.time);
              return (
                <div key={reservation._id} className="reservation-card">
                  <div className="reservation-header">
                    <div className="table-info">
                      <h3>Table {reservation.table.tableNumber}</h3>
                      <span className="location">{reservation.table.location}</span>
                    </div>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(reservation.status) }}
                    >
                      {reservation.status}
                    </span>
                  </div>
                  
                  <div className="reservation-details">
                    <div className="detail-row">
                      <div className="detail-item">
                        <span className="label">Date:</span>
                        <span className="value">{formatDate(reservation.date)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Time:</span>
                        <span className="value">{reservation.time}</span>
                      </div>
                    </div>
                    
                    <div className="detail-row">
                      <div className="detail-item">
                        <span className="label">Party Size:</span>
                        <span className="value">{reservation.partySize} guests</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Duration:</span>
                        <span className="value">{reservation.duration} minutes</span>
                      </div>
                    </div>
                    
                    <div className="detail-row">
                      <div className="detail-item">
                        <span className="label">Contact:</span>
                        <span className="value">{reservation.contactPhone}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Capacity:</span>
                        <span className="value">{reservation.table.capacity} guests</span>
                      </div>
                    </div>
                    
                    {reservation.specialRequests && (
                      <div className="special-requests">
                        <span className="label">Special Requests:</span>
                        <p>{reservation.specialRequests}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="reservation-actions">
                    {upcoming && reservation.status !== 'cancelled' && (
                      <button 
                        onClick={() => handleCancelReservation(reservation._id)}
                        className="cancel-btn"
                      >
                        Cancel Reservation
                      </button>
                    )}
                    {reservation.status === 'cancelled' && (
                      <span className="cancelled-notice">Reservation cancelled</span>
                    )}
                    {reservation.status === 'completed' && (
                      <span className="completed-notice">Reservation completed</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReservations;
