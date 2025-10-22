# Expense Tracker

An interactive expense tracker application built with Node.js, Express, MongoDB, and Chart.js. Features user authentication, expense management, and data visualization.

## Features

- User registration and login
- Add, view, update, and delete expenses
- Expense categorization
- Pie chart visualization of expenses by category
- Background video on all pages
- Responsive design

## Prerequisites

- Node.js
- MongoDB (running locally or MongoDB Atlas)
- MongoDB Compass (for viewing data)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd expense-tracker
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with:
   ```
   MONGO_URI=mongodb://localhost:27017/expense-tracker
   JWT_SECRET=your_jwt_secret_key
   ```

4. Start MongoDB:
   Make sure MongoDB is running on your system.

5. Run the application:
   ```
   npm start
   ```

   For development with auto-restart:
   ```
   npm run dev
   ```

6. Open your browser and go to `http://localhost:5000`

## Usage

1. Register a new account or login with existing credentials.
2. Add expenses with amount, category, date, and description.
3. View your expenses list.
4. See the pie chart visualization of your expenses by category.
5. Logout when done.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Expenses
- `GET /api/expenses` - Get all expenses for logged-in user
- `POST /api/expenses` - Add a new expense
- `PUT /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT for authentication
- Chart.js for visualization
- HTML/CSS/JavaScript for frontend

## Database Schema

### User
- username: String (required, unique)
- email: String (required, unique)
- password: String (required, hashed)

### Expense
- user: ObjectId (reference to User)
- amount: Number (required)
- category: String (required)
- date: Date (default: current date)
- description: String
