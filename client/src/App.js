import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Tables from './pages/Tables';
import ReserveTable from './pages/ReserveTable';
import ReservationSuccess from './pages/ReservationSuccess';
import MyReservations from './pages/MyReservations';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/tables" element={<Tables />} />
            <Route path="/reserve/:tableId" element={<ReserveTable />} />
            <Route path="/reservation-success" element={<ReservationSuccess />} />
            <Route path="/my-reservations" element={<MyReservations />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
