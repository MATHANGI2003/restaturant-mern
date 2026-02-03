import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './ReservationSuccess.css';

const ReservationSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [reservation, setReservation] = useState(null);

  useEffect(() => {
    if (location.state?.reservation) {
      setReservation(location.state.reservation);
    } else {
      navigate('/');
    }
  }, [location, navigate]);

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (!reservation) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="reservation-success">
      <div className="success-container">
        <div className="success-icon">✓</div>
        <h1>Reservation Confirmed!</h1>
        <p>Your table has been successfully reserved.</p>
        
        <div className="reservation-details">
          <h2>Reservation Details</h2>
          
          <div className="detail-grid">
            <div className="detail-item">
              <span className="label">Table Number:</span>
              <span className="value">Table {reservation.table.tableNumber}</span>
            </div>
            
            <div className="detail-item">
              <span className="label">Date:</span>
              <span className="value">{formatDate(reservation.date)}</span>
            </div>
            
            <div className="detail-item">
              <span className="label">Time:</span>
              <span className="value">{reservation.time}</span>
            </div>
            
            <div className="detail-item">
              <span className="label">Party Size:</span>
              <span className="value">{reservation.partySize} guests</span>
            </div>
            
            <div className="detail-item">
              <span className="label">Duration:</span>
              <span className="value">{reservation.duration} minutes</span>
            </div>
            
            <div className="detail-item">
              <span className="label">Location:</span>
              <span className="value">{reservation.table.location}</span>
            </div>
            
            <div className="detail-item">
              <span className="label">Status:</span>
              <span className="value status-badge pending">{reservation.status}</span>
            </div>
            
            {reservation.specialRequests && (
              <div className="detail-item full-width">
                <span className="label">Special Requests:</span>
                <span className="value">{reservation.specialRequests}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="actions">
          <button onClick={() => navigate('/my-reservations')} className="view-reservations-btn">
            View My Reservations
          </button>
          <button onClick={() => navigate('/')} className="home-btn">
            Back to Home
          </button>
        </div>
        
        <div className="important-info">
          <h3>Important Information</h3>
          <ul>
            <li>Please arrive 10 minutes before your reservation time</li>
            <li>Your reservation will be held for 15 minutes past the scheduled time</li>
            <li>For any changes or cancellations, please contact us at least 2 hours in advance</li>
            <li>Contact phone: {reservation.contactPhone}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReservationSuccess;
