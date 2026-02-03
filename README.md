# Restaurant Table Booking System

A full-stack MERN application for restaurant table reservations with user authentication and management features.

## Features

- **User Authentication**: Register, login, and manage user accounts
- **Table Management**: View available tables with filtering options
- **Reservation System**: Book tables with date, time, and party size
- **User Dashboard**: View and manage personal reservations
- **Responsive Design**: Mobile-friendly interface
- **Real-time Status**: Track table availability and reservation status

## Tech Stack

### Frontend
- React.js
- React Router
- Axios for API calls
- CSS3 with modern styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant-table-booking
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

3. **Environment Setup**
   - Create a `.env` file in the root directory
   - Add the following environment variables:
   ```
   MONGODB_URI=mongodb://localhost:27017/restaurant_booking
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   PORT=5000
   NODE_ENV=development
   ```

4. **Database Setup**
   - Make sure MongoDB is running on your system
   - Or update the `MONGODB_URI` with your MongoDB Atlas connection string

5. **Start the Application**
   
   **Development Mode (Recommended):**
   ```bash
   npm run dev
   ```
   This will start both the backend server (port 5000) and frontend development server (port 3000) concurrently.

   **Manual Start:**
   ```bash
   # Start backend server
   npm run server
   
   # In another terminal, start frontend
   npm run client
   ```

   **Production Mode:**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tables
- `GET /api/tables` - Get all tables (with filtering)
- `GET /api/tables/:id` - Get specific table
- `POST /api/tables` - Create new table (admin/staff)
- `PUT /api/tables/:id` - Update table (admin/staff)
- `DELETE /api/tables/:id` - Delete table (admin)

### Reservations
- `GET /api/reservations` - Get all reservations (admin/staff)
- `GET /api/reservations/my` - Get user's reservations
- `GET /api/reservations/:id` - Get specific reservation
- `POST /api/reservations` - Create new reservation
- `PUT /api/reservations/:id` - Update reservation
- `DELETE /api/reservations/:id` - Cancel reservation

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (customer/staff/admin)
}
```

### Table Model
```javascript
{
  tableNumber: Number (unique),
  capacity: Number (1-12),
  location: String (indoor/outdoor/private/bar),
  status: String (available/occupied/reserved/maintenance),
  features: [String] (window/corner/near-entrance/quiet-area/accessible)
}
```

### Reservation Model
```javascript
{
  customer: ObjectId (ref: User),
  table: ObjectId (ref: Table),
  date: Date,
  time: String,
  duration: Number (minutes),
  partySize: Number,
  status: String (pending/confirmed/cancelled/completed),
  specialRequests: String,
  contactPhone: String
}
```

## Usage

1. **Register/Login**: Create an account or login to access the booking system
2. **Browse Tables**: View available tables with filtering options
3. **Make Reservation**: Select a table and provide booking details
4. **Manage Reservations**: View your reservations and cancel if needed
5. **Admin Features**: Manage tables and view all reservations (admin role)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit and push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.

## Support

For any issues or questions, please create an issue in the repository or contact the development team.
